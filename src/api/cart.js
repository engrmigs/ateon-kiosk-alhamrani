import api from "./api";

export default class Cart extends api {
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
      case "cart":
        request = this.#cartList(opt);
        break;
      case "payment":
        request = this.#paymentList(opt);
        break;
      case "voucher":
        request = this.#applyVoucher(opt);
        break;
      case "checkLoyaltyNumber":
        request = this.#loyalty(opt);
        break;
      case "orderType":
        request = this.#orderTypeList(opt);
        break;
      case "table":
        request = this.#tableList(opt);
        break;

      case "waiter":
        request = this.#waiterList(opt);
        break;
      default:
        break;
    }
    const res = await request;
    return res;
  }

  async save(key, opt, opt2, id) {
    !this.isKiosk && (await this.constructUrl());
    let request = null;
    switch (key) {
      case "addToCart":
        request = this.#addToCart(opt);
        break;
      case "computePrice":
        request = this.#computePrice(opt);
        break;
      case "emailReceipt":
        request = this.#emailReceipt(opt);
        break;
      case "checkoutCart":
        request = this.#checkoutCart(opt, opt2);
        break;
      case "holdCart":
        request = this.#holdCart(opt);
        break;
      case "cardTransaction":
        request = this.#cardTransaction(opt);
        break;
      case "generateTamara":
        request = this.#generateTamara(opt, opt2);
        break;
      case "restaurantCheckoutCart":
        request = this.#restaurantCheckoutCart(opt, opt2, id);
      default:
        break;
    }
    const res = await request;
    return res;
  }

  async touch(key, id, opt, opt2) {
    !this.isKiosk && (await this.constructUrl());
    let request = null;
    switch (key) {
      case "updateCartItem":
        request = this.#updateCartItemQuantity(id, opt);
        break;
      case "setBulkCart":
        request = this.#setBulkCart(id, opt);
        break;
      default:
        break;
    }
    const res = await request;
    return res;
  }

  async remove(key, id, options) {
    !this.isKiosk && (await this.constructUrl());
    let request = null;

    switch (key) {
      case "removeCartItem":
        request = this.#removeCartItem(id, options);
        break;
      case "clearCart":
        request = this.#clearCart(id, options);
        break;
      case "deleteTamara":
        request = this.#deleteTamara(options);
        break;
      default:
        break;
    }
    const res = await request;
    return res;
  }

  #cartList(params) {
    return this.GET({
      ...this.addHeaders(),
      url: `${this.url}/api/v1${this.prefixUrl}/carts`,
      params: params,
    });
  }

  #paymentList(param) {
    return this.GET({
      ...this.addHeaders(),
      url: `${this.url}/api/v1/checkout/payments`,
      params: param,
    });
  }

  #applyVoucher(code) {
    return this.GET({
      ...this.addHeaders(),
      url: `${this.url}/api/v1${this.prefixUrl}/carts?discountCode=${encodeURIComponent(code.voucherCode)}&paymentId=${code.paymentId}`,
    });
  }

  #loyalty(opt) {
    return this.GET({
      ...this.addHeaders(),
      url: `${this.url}/api/v1/checkout/loyalty-membership?mobileNumber=${opt}`,
    });
  }

  #orderTypeList(opt) {
    return this.GET({
      ...this.addHeaders(),
      url: `${this.url}/api/v1/kiosk/menus/order-types`,
    });
  }

  #tableList(opt) {
    return this.GET({
      ...this.addHeaders(),
      url: `${this.url}/api/v1/kiosk/menus/tables`,
    });
  }

  #waiterList(opt) {
    return this.GET({
      ...this.addHeaders(),
      url: `${this.url}/api/v1${this.prefixUrl}/waiters`,
    });
  }

  #addToCart(dt) {
    return this.POST({
      ...this.addHeaders(),
      url: `${this.url}/api/v1/kiosk/menus/carts/items`,
      data: dt,
    });
  }

  #computePrice(dt) {
    return this.POST({
      ...this.addHeaders(),
      url: `${this.url}/api/v1/checkout/compute-price`,
      data: dt,
    });
  }

  #emailReceipt(dt) {
    return this.POST({
      ...this.addHeaders(),
      url: `${this.url}/api/v1/checkout/email-receipt`,
      data: dt,
    });
  }

  #checkoutCart(dt) {
    console.log;
    return this.POST({
      ...this.addHeaders(),
      url: `${this.url}/api/v1/kiosk/menus/checkout`,
      data: dt,
    });
  }
  #restaurantCheckoutCart(dt, dt2, id) {
    return this.POST({
      ...this.addHeaders(),
      url: `${this.url}/api/v1/orders/${id}/pay`,
      data: dt,
    });
  }

  #holdCart(dt) {
    return this.POST({
      ...this.addHeaders(),
      url: `${this.url}/api/v1${this.prefixUrl}/checkout`,
      data: dt,
    });
  }

  #cardTransaction(dt) {
    return this.POST({
      ...this.addHeaders(),
      url: `${this.url}/api/v1/card-transactions`,
      data: dt,
    });
  }

  #generateTamara(dt, params) {
    return this.POST({
      ...this.addHeaders(),
      url: `${this.url}/api/v1/tamara`,
      data: dt,
      params: params,
    });
  }

  #updateCartItemQuantity(id, opt) {
    return this.PUT({
      ...this.addHeaders(),
      url: `${this.url}/api/v1/kiosk/menus/carts/items/${id}`,
      data: opt,
    });
  }
  #setBulkCart(id, opt) {
    return this.PUT({
      ...this.addHeaders(),
      url: `${this.url}/api/v1/carts/items/bulk`,
      data: opt,
    });
  }

  #removeCartItem(id, opt) {
    return this.DEL({
      ...this.addHeaders(),
      url: `${this.url}/api/v1/kiosk/menus/carts/items/${id}`,
      data: opt,
    });
  }

  #clearCart(id, opt) {
    return this.DEL({
      ...this.addHeaders(),
      url: `${this.url}/api/v1${this.prefixUrl}/carts/clear`,
      data: opt,
    });
  }
  #deleteTamara(opt) {
    return this.DEL({
      ...this.addHeaders(),
      url: `${this.url}/api/v1/tamara/${opt.checkoutId}/${opt.referenceId}`,
    });
  }
}
