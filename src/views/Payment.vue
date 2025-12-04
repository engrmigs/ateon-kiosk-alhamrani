<template>
  <div class="table-container">
    <TopNavigation hideLanguage />
    <div class="header">
      <Logo />
      <h1 class="header__title">
        {{ t("pay.how would you like to pay") }}
      </h1>
    </div>
    <div class="container-body">
      <div
        class="payment-options__item"
        v-for="(paymentOption, index) in paymentOptions"
        @click="pay"
      >
        <van-image :src="paymentOption.image" class="payment-image" />
        <div class="payment-option__description">
          <div class="payment-option__title">{{ paymentOption.name }}</div>
          <div class="payment-option__subtitle">({{ paymentOption.sub }})</div>
        </div>
      </div>
    </div>
  </div>
  <GlobalPopup
    v-model:show="showPopup"
    :message="popupMessage"
    :type="popupType"
    @confirm="showPopup = false"
  />
</template>

<script>
import Logo from "@/components/Logo.vue";
import cashless from "@/assets/icons/cashless.png";
import cash from "@/assets/icons/cash.png";
import TopNavigation from "@/components/TopNavigation.vue";

import CartAPI from "@/api/cart";
export default {
  name: "Table",

  setup() {
    const { t } = useI18n();
    const router = useRouter();

    const checkoutStore = useCheckoutStore();

    const cartAPI = new CartAPI();

    const paymentOptions = computed(() => [
      {
        id: "cashless",
        name: t("pay.pay here"),
        sub: t("pay.cashless"),
        image: cashless,
      },
      {
        id: "cash",
        name: t("pay.pay at the counter"),
        sub: t("pay.cash"),
        image: cash,
      },
    ]);

    const showPopup = ref(false);
    const popupMessage = ref("");
    const popupType = ref("");

    const pay = async () => {
      const options = {
        orderTypeId: checkoutStore.getOrderDetails().diningOption._id,
        status: "draft",
        tableId: checkoutStore.getOrderDetails().tableNumber?._id || null,
      };

      let orderNumber = null;
      console.log("options", options);
      const res = await cartAPI.save("checkoutCart", options);

      if ([200, 201].includes(res?.status)) {
        const { data } = res.data;

        orderNumber = data.trackingNumber.split("-").pop();
        checkoutStore.saveQr(data.qrCode);
        checkoutStore.clearCart();

        router.push(`/thankyou?orderNo=${orderNumber}`);
      } else {
        popupMessage.value =
          res?.response?.data?.data?.description || "Error checkout";
        popupType.value = "error";
        showPopup.value = true;
      }
    };
    return {
      t,
      cash,
      cashless,
      pay,
      paymentOptions,
      showPopup,
      popupMessage,
      popupType,
    };
  },
};
</script>

<style src="@/assets/scss/payment.scss" lang="scss" scoped></style>
