<template>
  <div class="default-container">
    <div class="header">
      <van-image :src="projectInfo.logoUrl" class="logo" />
      <h1 class="header__title">
        {{ t("default.where would you like to eat") }}
      </h1>
    </div>
    <div class="container-body">
      <div class="dining-option">
        <div
          class="dining-option__item"
          v-for="(orderType, index) in orderTypes"
          :key="index"
          @click="selectDiningOption(orderType)"
        >
          <van-image
            :src="orderType.name.toLowerCase() == 'dine in' ? dineIn : takeOut"
          />
          <div class="dining-option__label">
            {{ t(`default.${orderType.name.toLowerCase()}`) }}
          </div>
        </div>
      </div>
    </div>
    <div class="footer">
      <LanguageItems />
    </div>
  </div>
</template>

<script>
import LanguageItems from "@/components/LanguageItems.vue";
import dineIn from "@/assets/icons/dine-in.png";
import takeOut from "@/assets/icons/take-out.png";
import logo from "@/assets/icons/ateon-logo.png";
import AuthAPI from "@/api/login";
import CartAPI from "@/api/cart";
export default {
  name: "Dine In Options",
  setup() {
    const { t } = useI18n();
    const router = useRouter();
    const checkoutStore = useCheckoutStore();

    const authAPI = new AuthAPI();
    const cartAPI = new CartAPI();
    const orderTypes = ref([]);

    const projectInfo = checkoutStore.getProjectInfo();

    const getOrderTypes = async () => {
      const res = await cartAPI.list("orderType");
      const { data } = res.data;
      orderTypes.value = data;
    };
    const selectDiningOption = async (option) => {
      checkoutStore.setDiningOption(option);
      router.push({ name: "Home" });
    };

    onMounted(() => {
      getOrderTypes();
    });
    return {
      t,
      router,
      dineIn,
      takeOut,
      orderTypes,
      logo,
      projectInfo,
      selectDiningOption,
      getOrderTypes,
    };
  },
};
</script>

<style src="@/assets/scss/default.scss" lang="scss" scoped></style>
