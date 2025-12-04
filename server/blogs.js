const fs = require('fs');
const https = require('https');
require('dotenv').config();

const args = process.argv || [];
let hasPath = "html"
let targetEnv = process.env.SERVER_ENV || "dev"
if (args.length == 3) {
  if (args[2]) {
    hasPath = args[2] // path
  }
} else if(args.length == 4) {
  if (args[2]) {
    hasPath = args[2] // path
  }
  if (args[3]) {
    targetEnv = args[3]
  }
}

let urls = require(`./endpoint.${targetEnv}.json`);

function friendlyUrl(value) {
  return value == undefined ? '' : value.replace(/[^a-z0-9_]+/gi, '-').replace(/^-|-$/g, '').toLowerCase();
}

function writeData(filePath, data, httpCall = '') {
  console.log('Writing: ' + filePath);
  fs.writeFile(filePath, data, (err) => {
    if (err)
      console.log(err);
    else {
      console.log("File written successfully\n" + filePath + ' ---- ' + httpCall);
    }
  });
}

async function callApi(url, key) {
  console.log('Calling: ' + url + '\n');
  https.get(url, (resp) => {
    let data = '';
    resp.on('data', (chunk) => {
      data += chunk;
    });
    resp.on('end', async () => {

      const keyName = key.split("-")
      const dt = await JSON.parse(data) || {}
      console.log('dt', dt)
      let nginxRoute = ''

      const jsonList = {}
      dt.data.forEach(item => {
        const path = friendlyUrl(item['friendly_url'])
        jsonList[path] = item
      })    
      Object.keys(jsonList).forEach(key => {
        // Write data
        const item = jsonList[key]

        if (!fs.existsSync(`../${hasPath}/dynamic/blogs_data`)) {
          fs.mkdirSync(`../${hasPath}/dynamic/blogs_data`, { recursive: true })
        }
        writeData(`../${hasPath}/dynamic/blogs_data/${key}` + '.json', JSON.stringify(item))

        // Write NGINX Route
        nginxRoute += `
    location /blog/${key} {
        rewrite ^ /index.html break;
        sub_filter_once off;
        sub_filter '<title>Ateon Kiosk -' '<title>${item['friendly_url']}';
    }
`
     
// sub_filter_once off;
// sub_filter '<meta toreplace>' '${proccessProperty(seoarr[key])}';
// sub_filter '<title>vessell-alpha' '<title>${seoarr[key].title}';
      });

      writeData(`../loc_${keyName[2]}` + '.conf', nginxRoute, url)

      let nginxConf = await fs.readFileSync('./nginx.conf', { encoding: 'utf8', flag: 'r' });
      nginxConf = nginxConf.replace('# dynamic route', `
        include ./loc_${keyName[2]}.conf;
        # dynamic route
      `)

      writeData(`../nginx.conf`, nginxConf, '')
      
    });

  }).on("error", (err) => {
    console.log("Error: " + err.message);
  });
}
// console.log(urls)

callApi(urls['worker-call-blogs'], 'worker-call-blogs')
