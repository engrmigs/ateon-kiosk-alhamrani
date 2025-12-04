import api from "./api";
export default class Banner extends api {
  constructor() {
    const isKiosk = localStorage.getItem("isKiosk") === "false" ? false : true;
    super(
      isKiosk
        ? {
            module: "login",
            url: import.meta.env.VITE_APP_DOMAIN,
          }
        : {
            module: "login",
            urljson: "/dynamic/aapi/active-call.json",
          }
    );
    this.isKiosk = isKiosk;
  }
  async list(key, opt) {
    !this.isKiosk && (await this.constructUrl());
    let request = null;
    switch (key) {
      case "banner":
        request = this.#bannerList(opt);
        break;
    }

    const res = await request;
    return res;
  }

  #bannerList(param) {
    return this.GET({
      ...this.addHeaders(),
      url: `${this.url}/api/v1/kiosk/banners/self_ordering_kiosk`,
      params: param,
    });
  }
}
