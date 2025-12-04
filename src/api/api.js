import axios from "axios";
import { useCheckoutStore } from "@/stores/checkout.js";

export default class API {
  Checkout = new useCheckoutStore();
  url = "";
  module = "";
  urljson = "";

  constructor(opt = {}) {
    this.module = opt.module || false;
    this.url = opt.url || false;
    this.urljson = opt.urljson || false;
  }

  async POST(opt) {
    try {
      const res = await axios({ ...opt, method: "POST" });
      return res;
    } catch (err) {
      return err;
    }
  }

  async GET(opt) {
    try {
      const res = await axios({
        ...opt,
        method: "GET",
        cancelToken: opt.cancelToken,
      });
      return res;
    } catch (err) {
      return err;
    }
  }

  async PUT(opt) {
    try {
      const res = await axios({ ...opt, method: "PUT" });
      return res;
    } catch (err) {
      return err;
    }
  }

  async DEL(opt) {
    try {
      const res = await axios({ ...opt, method: "DELETE" });
      return res;
    } catch (err) {
      return err;
    }
  }

  async constructUrl(opt = {}) {
    const res = await fetch(this.urljson);
    const file = await res.json();

    this.url = file.url;
    return file.url;
  }
  
  addHeaders(isTokenize = false) {
    const ud = this.Checkout.getToken();
    const headers = {};

    if (!isTokenize) {
      return {
        headers: {
          Authorization: "Bearer " + ud,
          ...headers,
        },
      };
    } else {
      return {
        headers: {
          ...headers,
        },
      };
    }
  }

  dataToParams(obj = {}) {
    const p = [];
    Object.keys(obj).forEach((x) => {
      p.push(`${x}=${obj[x]}`);
    });
    return p.join("&");
  }
}
