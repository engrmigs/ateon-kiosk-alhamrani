<template>
  <div class="table-container" @click="returnToHome">
    <div class="header">
      <Logo />
      <h1 class="header__title">{{ t("thankyou.thank you") }}</h1>
      <div class="header__subtitle">
        {{ t("thankyou.proceed to counter for payment") }}
      </div>
    </div>
    <div class="container-body">
      <div class="table-number">
        <div class="table-number__title">{{ t("thankyou.your order no") }}</div>
        <div class="table-number__value">{{ orderNumber }}</div>
      </div>
      <div class="table-number__detail">
        <div
          class="table-number__title"
          v-if="orderType === 'dine in' && tableNumber"
        >
          {{ t("table.table number") }}: {{ tableNumber.name }}
        </div>
        <div class="table-number__qr">
          <van-image :src="qr" />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
// import qr from "@/assets/icons/qr.png";
import Logo from "@/components/Logo.vue";
export default {
  name: "Table",
  setup() {
    const { t } = useI18n();
    const router = useRouter();
    const orderNumber = ref("");
    const tableNumber = ref("");
    const qr = ref("");
    const checkoutStore = useCheckoutStore();

    const orderType = computed(() => {
      return checkoutStore.getOrderDetails().diningOption.name?.toLowerCase();
    });

    const returnToHome = () => {
      router.push("/");
      checkoutStore.clearAll();
    };
    onMounted(() => {
      orderNumber.value = router.currentRoute.value.query.orderNo;
      qr.value = checkoutStore.getQr();
      tableNumber.value = checkoutStore.getOrderDetails().tableNumber || null;

      setTimeout(() => {
        returnToHome();
      }, 5000);
    });

    return {
      t,
      qr,
      orderNumber,
      orderType,
      tableNumber,
      returnToHome,
    };
  },
};
</script>
<style src="@/assets/scss/thankyou.scss" lang="scss" scoped></style>
