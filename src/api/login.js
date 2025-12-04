import api from "./api";
export default class Login extends api {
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
  async save(key, opt) {
    !this.isKiosk && (await this.constructUrl());
    let request = null;
    switch (key) {
      case "authorize":
        request = this.#authorize(opt);
        break;

      case "verify":
        request = this.#verify(opt);
        break;
      default:
        break;
    }

    const res = await request;
    return res;
  }

  #authorize(dt) {
    console.log("dt", dt);
    return this.POST({
      ...this.addHeaders(true),
      url: `${this.url}/api/v1/kiosk/authorize`,
      data: dt,
    });
  }

    #verify(dt) {
    console.log("dt", dt);
    return this.POST({
      ...this.addHeaders(true),
      url: `${this.url}/api/v1/auth/login/supervisor`,
      data: dt,
    });
  }
}
