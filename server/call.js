const fs = require('fs');
const https = require('https');

class DynamicData {
  hasPath = "html"
  urls = {}
  constructor(hasPath = "html", targetEnv = "dev") {
    this.hasPath = hasPath
    this.urls = require(`./endpoint.${targetEnv}.json`);
  }
  
  async writeData(filePath, data) {
    return new Promise(resolve => {
      const folderPath = filePath.split("/").slice(0, -1).join("/")
      if(!fs.existsSync(folderPath)) {
        fs.mkdirSync(folderPath, { recursive: true}, function (err) {
          if (err) {
            console.log(err)
          };
        });
      }

      fs.writeFile(filePath, data, (err) => {
        if (!err) {
          console.log("File written successfully: " + filePath);
          resolve()
          return
        }
        console.log(err);
        resolve()
      });
    })
  }

  async callApi(url, key) {
    const keyName = key.split('-')
    return new Promise((resolve) => {
      console.log('Calling: ' + key);
      https.get(url, (resp) => {
        let data = '';
        resp.on('data', (chunk) => {
          data += chunk;
        });
        resp.on('end', async () => {
          if (keyName.length > 1) {
            if (!fs.existsSync(`../${this.hasPath}/dynamic/${keyName[0]}`)) {
              fs.mkdirSync(`../${this.hasPath}/dynamic/${keyName[0]}`, { recursive: true })
            }
            await this.writeData(`../${this.hasPath}/dynamic/${keyName[0]}/${keyName[1]}` + '.json', data, url)
            resolve()
          } else {
            if (!fs.existsSync(`../${this.hasPath}/dynamic`)) {
              fs.mkdirSync(`../${this.hasPath}/dynamic`, { recursive: true })
            }
            await this.writeData(`../${this.hasPath}/dynamic/${keyName[0]}` + '.json', data, url)
            resolve()
          }
        });
      }).on("error", (err) => {
        console.log("Error: " + err.message);
      });
    })
  }

  friendlyUrl(value) {
    return value == undefined ? '' : value.replace(/[^a-z0-9_]+/gi, '-').replace(/^-|-$/g, '').toLowerCase();
  }
}
module.exports = DynamicData