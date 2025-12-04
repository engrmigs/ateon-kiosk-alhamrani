import api from "./api";
export default class Transaction extends api {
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
  async list(key, opt, id) {
    !this.isKiosk && (await this.constructUrl());
    let request = null;
    switch (key) {
      case "transaction":
        request = this.#transactionList(opt);
        break;

      case "cardTransaction":
        request = this.#cardTransactionList(opt);
        break;
      case "refundPayment":
        request = this.#refundPaymentList(opt, id);
        break;
      case "receipt":
        request = this.#receipt(opt, id);
        break;
      case "print":
        request = this.#print(opt, id);
        break;
      case "projectList":
        request = this.#projectList(opt);
        break;
      case "reconciliations":
        request = this.#reconciliationList(opt);
        break;
      case "kitchenOrderList":
        request = this.#kitchenOrderList(opt);
        break;
      case "kitchenKanban":
        request = this.#kitchenKanban(opt);
        break;
    }

    const res = await request;
    return res;
  }

  async save(key, opt, id) {
    !this.isKiosk && (await this.constructUrl());
    let request = null;
    switch (key) {
      case "transactionReceipt":
        request = this.#sendTransactionReceipt(opt);
        break;
      case "initiateReturn":
        request = this.#initiateReturn(opt, id);
        break;
      case "requestReturn":
        request = this.#requestReturn(opt, id);
        break;
      case "cancelOrder":
        request = this.#cancelOrder(opt, id);
        break;

      case "refund":
        request = this.#refund(opt, id);
        break;
      case "cardRefund":
        request = this.#cardRefund(opt, id);
        break;
      case "productReplacement":
        request = this.#productReplacement(opt, id);
        break;
      case "sendSMS":
        request = this.#sendSMS(opt);
        break;
      case "initiateReprocess":
        request = this.#initiateReprocess(opt, id);
        break;
      case "reprocessRecompute":
        request = this.#reprocessCompute(opt, id);
        break;
      case "reconciliation":
        request = this.#reconcile(opt);
        break;
    }

    const res = await request;
    return res;
  }

  async touch(key, id, opt, url) {
    !this.isKiosk && (await this.constructUrl());
    let request = null;
    switch (key) {
      case "resumeCart":
        request = this.#resumeCart(id);
        break;

      case "reprocessOrder":
        request = this.#reprocessOrder(id, opt);
        break;

      case "kitchenOrderDetail":
        request = this.#updateKitchenOrderDetail(id, opt);
        break;

      case "kitchenKanbanUpdate":
        request = this.#updateKitchenKanban(id, opt, url);
        break;

      default:
        break;
    }
    const res = await request;
    return res;
  }

  async one(key, opt) {
    !this.isKiosk && (await this.constructUrl());
    let request = null;
    switch (key) {
      case "transactionDetail":
        request = this.#transactionDetail(opt);
        break;

      case "cardTransactionDetail":
        request = this.#cardTransactionDetail(opt);
        break;

      case "kitchenOrderDetail":
        request = this.#kitchenOrderDetail(opt);
        break;
    }

    const res = await request;
    return res;
  }

  #transactionDetail(id) {
    return this.GET({
      ...this.addHeaders(),
      url: `${this.url}/api/v1/orders/${id}`,
    });
  }

  #transactionList(param) {
    return this.GET({
      ...this.addHeaders(),
      url: `${this.url}/api/v1/orders?${param}`,
      // params: param
    });
  }

  #cardTransactionDetail(id) {
    return this.GET({
      ...this.addHeaders(),
      url: `${this.url}/api/v1/card-transactions/${id}`,
    });
  }

  #kitchenOrderDetail(id) {
    return this.GET({
      ...this.addHeaders(),
      url: `${this.url}/api/v1/kitchen-orders/${id}`,
    });
  }

  #cardTransactionList(param) {
    return this.GET({
      ...this.addHeaders(),
      url: `${this.url}/api/v1/card-transactions?${param}`,
    });
  }

  #refundPaymentList(param, id) {
    return this.GET({
      ...this.addHeaders(),
      url: `${this.url}/api/v1/orders/${id}/refund/options`,
    });
  }

  #receipt(param, id) {
    return this.GET({
      ...this.addHeaders(),
      url: `${this.url}/api/v1/orders/${id}/receipt`,
    });
  }

  #print(param, id) {
    return this.GET({
      ...this.addHeaders(),
      url: `${this.url}/api/v1/orders/${id}/print`,
    });
  }

  #projectList(param) {
    return this.GET({
      ...this.addHeaders(),
      url: `${this.url}/api/v1/projects/selection`,
      params: param,
    });
  }

  #reconciliationList(param) {
    console.log("param", param);
    return this.GET({
      ...this.addHeaders(),
      url: `${this.url}/api/v1/reconciliations?${param}`,
    });
  }

  #kitchenOrderList(param) {
    console.log();
    return this.GET({
      ...this.addHeaders(),
      url: `${this.url}/api/v1/kitchen-orders?${param}`,
    });
  }
  #kitchenKanban(param) {
    console.log();
    return this.GET({
      ...this.addHeaders(),
      url: `${this.url}/api/v1/kitchen-orders/kanban`,
      params: param,
    });
  }

  #sendTransactionReceipt(dt) {
    return this.POST({
      ...this.addHeaders(),
      url: `${this.url}/api/v1/orders/send-email`,
      data: dt,
    });
  }

  #initiateReturn(dt, id) {
    return this.POST({
      ...this.addHeaders(),
      url: `${this.url}/api/v1/orders/${id}/return/initiate`,
      data: dt,
    });
  }

  #requestReturn(dt, id) {
    return this.POST({
      ...this.addHeaders(),
      url: `${this.url}/api/v1/orders/${id}/return`,
      data: dt,
    });
  }
  #cancelOrder(dt, id) {
    return this.POST({
      ...this.addHeaders(),
      url: `${this.url}/api/v1/orders/${id}/cancel`,
      data: dt,
    });
  }

  #refund(dt, id) {
    return this.POST({
      ...this.addHeaders(),
      url: `${this.url}/api/v1/orders/${id}/refund`,
      data: dt,
    });
  }

  #cardRefund(dt, id) {
    return this.POST({
      ...this.addHeaders(),
      url: `${this.url}/api/v1/card-transactions/${id}/refund`,
      data: dt,
    });
  }

  #productReplacement(dt, id) {
    return this.POST({
      ...this.addHeaders(),
      url: `${this.url}/api/v1/orders/${id}/refund`,
      data: dt,
    });
  }

  #sendSMS(opt) {
    return this.POST({
      ...this.addHeaders(),
      url: `${this.url}/api/v1/orders/send-sms`,
      data: opt,
    });
  }

  #initiateReprocess(dt, id) {
    return this.POST({
      ...this.addHeaders(),
      url: `${this.url}/api/v1/orders/${id}/reprocess/initiate`,
      data: dt,
    });
  }

  #reprocessCompute(dt, id) {
    return this.POST({
      ...this.addHeaders(),
      url: `${this.url}/api/v1/orders/${id}/reprocess/compute`,
      data: dt,
    });
  }

  #reconcile(dt) {
    return this.POST({
      ...this.addHeaders(),
      url: `${this.url}/api/v1/reconciliations`,
      data: dt,
    });
  }

  #resumeCart(id) {
    return this.PUT({
      ...this.addHeaders(),
      url: `${this.url}/api/v1/orders/${id}/resume`,
    });
  }

  #reprocessOrder(id, opt) {
    return this.PUT({
      ...this.addHeaders(),
      url: `${this.url}/api/v1/orders/${id}/reprocess`,
      data: opt,
    });
  }

  #updateKitchenOrderDetail(id, opt) {
    return this.PUT({
      ...this.addHeaders(),
      url: `${this.url}/api/v1/kitchen-orders/${id}`,
      data: opt,
    });
  }

  #updateKitchenKanban(id, opt, url) {
    return this.PUT({
      ...this.addHeaders(),
      url: `${this.url}/api/v1/kitchen-orders/${id}/move?${url}`,
      data: opt,
    });
  }
}
