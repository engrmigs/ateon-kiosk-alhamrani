const https = require("https");
require("dotenv").config();

const args = process.argv || [];
// let funcCall = "call";
let targetEnv = process.env.SERVER_ENV || "dev";
let hasPath = process.env.SERVER_ENV == "loc" ? "public" : "html";
let serverDomain = process.env.SERVER_DOMAIN || "no-domain";

let urls = require(`./endpoint.${targetEnv}.json`);

const dynamicCall = require("./call");
const SEOWriter = require("./seoWriter");
const SitemapWriter = require("./sitemapWriter");
const FileCacheClass = require("./fileCache");

const staticSEO = require("./route");

async function generateDynNx(DynamicData, FileCache, target) {
  console.log("here");
  return new Promise((resolve) => {
    https
      .get(urls[target], (resp) => {
        let data = "";
        resp.on("data", (chunk) => {
          data += chunk;
        });
        resp.on("end", async () => {
          let _tempWrite = "";
          let _tempSWrite = "";
          const dt = (await JSON.parse(data)) || {};
          console.log("dt", dt);
          for (const key in dt.body || dt.data) {
            const item = dt?.body?.[key] || dt?.data?.[key];
            const path = DynamicData.friendlyUrl(
              item["friendly_url"] || item["slug"]
            );
            await DynamicData.writeData(
              `../${hasPath}/dynamic/${target}/${path}` + ".json",
              JSON.stringify(item)
            );

            // const _tempseo = new SEOWriter();
            // _tempWrite += _tempseo
            //   .addLocation(`/news/${path}`)
            //   .addTitle(item["friendly_url"] || item["slug"])
            //   .addDescription(
            //     `Ateon - ${item["friendly_url"] || item["slug"]}`
            //   )
            //   .getResult();

            // const _tempsitemap = new SitemapWriter();
            // _tempSWrite += _tempsitemap
            //   .addLocation(`/news/${path}`, serverDomain)
            //   .addLastModified()
            //   .addChangeFrequency()
            //   .addPriority("0.7")
            //   .getResult();
          }
          await FileCache.DynamicInclude({
            name: target,
            content: _tempWrite,
          });
          await FileCache.DynamicSitemap(_tempSWrite);
          resolve();
        });
      })
      .on("error", (err) => {
        console.log("Error: " + err.message);
      });
  });
}

async function generateDynDt(DynamicData) {
  return new Promise(async (resolve) => {
    for (const key in urls) {
      if (key.indexOf("active-call") > -1) {
        await DynamicData.writeData(
          `../${hasPath}/dynamic/aapi/${key}` + ".json",
          JSON.stringify({ url: urls[key] }),
          key
        );
      } else if (key.indexOf("worker-call") > -1) {
      } else {
        await DynamicData.callApi(urls[key], key);
      }
    }
    resolve();
  });
}

async function generateStaticNx(FileCache, FileSeo) {
  return new Promise(async (resolve) => {
    let _tempWrite = "";
    let _tempSWrite = "";
    for (const key in FileSeo) {
      const seo = FileSeo[key];
      const _tempseo = new SEOWriter();
      _tempWrite += _tempseo
        .addLocation(seo.path)
        .addTitle(seo.title)
        .addDescription(seo.description)
        .getResult();
      const _tempsitemap = new SitemapWriter();
      _tempSWrite += _tempsitemap
        .addLocation(`${seo.path}`, serverDomain)
        .addLastModified()
        .addChangeFrequency()
        .addPriority("1")
        .getResult();
    }
    await FileCache.DynamicInclude({
      name: "static_path",
      content: _tempWrite,
    });
    await FileCache.DynamicSitemap(_tempSWrite);
    resolve();
  });
}

async function processData() {
  const FileCache = await FileCacheClass.SetNginxBase();

  console.log("args", args);
  if (args.length >= 2) {
    if (args[2] == undefined) {
      DynamicData = new dynamicCall(hasPath, targetEnv);
      await generateDynDt(DynamicData);
      await generateStaticNx(FileCache, staticSEO);
      //await generateDynNx(DynamicData, FileCache, "worker-call-blogs");
      //await generateDynNx(DynamicData, FileCache, "worker-call-posts");
      await FileCache.SaveNginxConf();
      await FileCache.SaveSitemap();
    } else if (args[2] == "call") {
      let mode = "all";
      if (args[3]) {
        mode = args[3];
      }
      DynamicData = new dynamicCall(hasPath, targetEnv);
      if (mode == "all") {
        await generateDynDt(DynamicData);
      } else {
        if (urls[mode]) {
          await DynamicData.callApi(urls[mode], mode);
        }
      }
    } else if (args[2] == "dynamic") {
      let mode = "worker-call-posts";
      if (!args[3]) return;
      if (args[3]) {
        mode = args[3];
      }
      // 'worker-call-blogs'
      DynamicData = new dynamicCall(hasPath, targetEnv);
      await generateStaticNx(FileCache, staticSEO);
      await generateDynNx(DynamicData, FileCache, mode);

      await FileCache.SaveNginxConf();
      await FileCache.SaveSitemap();
    }
  }
}

processData();

// for Dev.
// node index.js ---OR--- node index.js call about public dev ---OR--- node index.js dynamic worker-call-blogs
