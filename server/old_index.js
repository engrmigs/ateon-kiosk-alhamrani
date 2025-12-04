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
console.log(process.env)

let urls = require(`./endpoint.${targetEnv}.json`);


function writeData(filePath, data, httpCall) {
  console.log('Writing: ' + filePath);
  fs.writeFile(filePath, data, (err) => {
    if (err)
      console.log(err);
    else {
      console.log("File written successfully\n" + filePath + ' ---- ' + httpCall);
    }
  });
}

function callApi(url, key) {
  const keyName = key.split('-')

  console.log('Calling: ' + url + '\n');
  https.get(url, (resp) => {
    let data = '';
    resp.on('data', (chunk) => {
      data += chunk;
    });
    resp.on('end', () => {
      console.log('Successful call: ' + url + '\n');
      if (keyName.length > 1) {
        if (!fs.existsSync(`../${hasPath}/dynamic/${keyName[0]}`)) {
          fs.mkdirSync(`../${hasPath}/dynamic/${keyName[0]}`, { recursive: true })
        }
        writeData(`../${hasPath}/dynamic/${keyName[0]}/${keyName[1]}` + '.json', data, url)
      } else {
        if (!fs.existsSync(`../${hasPath}/dynamic`)) {
          fs.mkdirSync(`../${hasPath}/dynamic`, { recursive: true })
        }
        writeData(`../${hasPath}/dynamic/${keyName[0]}` + '.json', data, url)
      }
      
    });

  }).on("error", (err) => {
    console.log("Error: " + err.message);
  });
}

Object.keys(urls).forEach(key => {
  if (key.indexOf('active-call') > -1) {
    if (!fs.existsSync(`../${hasPath}/dynamic/aapi`)) {
      fs.mkdirSync(`../${hasPath}/dynamic/aapi`, { recursive: true })
    }
    writeData(`../${hasPath}/dynamic/aapi/${key}` + '.json', JSON.stringify({url: urls[key]}), key)
  } else if(key.indexOf('worker-call') > -1) {
    
  } else {
    callApi(urls[key], key)
  }
})