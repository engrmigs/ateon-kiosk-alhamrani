import api from "./api";
export default class Category extends api {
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
  async list(key) {
    !this.isKiosk && (await this.constructUrl());
    let request = null;
    switch (key) {
      case "menu":
        request = this.#categoryList();
        break;
    }

    const res = await request;
    return res;
  }

  #categoryList() {
    return this.GET({
      ...this.addHeaders(),
      url: `${this.url}/api/v1/kiosk/menus/categories`,
    });
  }
}
