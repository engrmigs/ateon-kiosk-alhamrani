import api from "./api";
export default class Product extends api {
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
      case "menu":
        request = this.#menuList(opt);
        break;
    }

    const res = await request;
    return res;
  }

  async one(key, opt) {
    !this.isKiosk && (await this.constructUrl());
    let request = null;
    switch (key) {
      case "productVariant":
        request = this.#getProductVariant(opt);
        break;

      case "relatedProduct":
        request = this.#getRelatedProducts(opt);
        break;

      case "getMenu":
        request = this.#getMenu(opt);
        break;
    }

    const res = await request;
    return res;
  }

  #menuList(param) {
    return this.GET({
      ...this.addHeaders(),
      url: `${this.url}/api/v1/kiosk/menus`,
      params: param,
    });
  }

  #getProductVariant(opt) {
    return this.GET({
      ...this.addHeaders(),
      url: `${this.url}/api/v1/products/${opt}/variants`,
    });
  }

  #getRelatedProducts(opt) {
    return this.GET({
      ...this.addHeaders(),
      url: `${this.url}/api/v1/products/${opt}/related-products`,
    });
  }

  #getMenu(opt) {
    return this.GET({
      ...this.addHeaders(),
      url: `${this.url}/api/v1/kiosk/menus/${opt}`,
    });
  }
}
