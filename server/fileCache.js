const fs = require('fs');

class FileCache {
  FacheNginx = ""
  FacheSiteMap = ""
  FacheSeo = ""
  constructor(FacheNginx, FacheSiteMap) {
    this.FacheNginx = FacheNginx
    this.FacheSiteMap = FacheSiteMap
  }

  static async SetNginxBase() {
    let nginx = ""
    let sitemap = ""
    if (fs.existsSync('../nginx.conf')) {
      console.log("Reusing nginx.conf")
      nginx = await fs.readFileSync('../nginx.conf', { encoding: 'utf8', flag: 'r' });
    } else {
      console.log("Creating New nginx.conf")
      nginx = await fs.readFileSync('./nginx.conf', { encoding: 'utf8', flag: 'r' });
    }

    console.log("Creating New sitemap.xml")
    sitemap = await fs.readFileSync('./sitemap.xml', { encoding: 'utf8', flag: 'r' });

    // if (fs.existsSync('../html/sitemap.xml')) {
    //   console.log("Reusing sitemap.xml")
    //   sitemap = await fs.readFileSync('../html/sitemap.xml', { encoding: 'utf8', flag: 'r' });
    // } else {
    //   console.log("Creating New sitemap.xml")
    //   sitemap = await fs.readFileSync('./sitemap.xml', { encoding: 'utf8', flag: 'r' });
    // }
    return new FileCache(nginx, sitemap)
  }

  async DynamicInclude(opt = {
    name: "default_name",
    content: ""
  }) {
    return new Promise(resolve => {
      if (!this.FacheNginx.includes(`include ./loc_${opt.name}.conf`)) {
        this.FacheNginx = this.FacheNginx.replace('# dynamic route', `\n\t\tinclude ./loc_${opt.name}.conf;\n\t\t# dynamic route`)
      }

      fs.writeFile(`../loc_${opt.name}.conf`, opt.content, (err) => {
        if (!err) {
          resolve()
          return
        }
      });
    })
  }

  async DynamicSitemap(locations = "") {
    return new Promise(resolve => {
      this.FacheSiteMap = this.FacheSiteMap.replace('<!-- $location$ -->', `\n\t${locations}\n\t<!-- $location$ -->`)
      resolve()
    })
  }

  async SaveNginxConf() {
    return new Promise(resolve => {
      fs.writeFile(`../nginx.conf`, this.FacheNginx, (err) => {
        if (!err) {
          resolve()
          return
        }
        
      });
    })
  }

  async SaveSitemap() {
    return new Promise(resolve => {
      fs.writeFile(`../html/sitemap.xml`, this.FacheSiteMap, (err) => {
        if (!err) {
          resolve()
          return
        }
        
      });
    })
  }
}

module.exports = FileCache