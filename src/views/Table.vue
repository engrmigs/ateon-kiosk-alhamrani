<template>
  <div class="table-container">
    <TopNavigation hideLanguage />
    <div class="header">
      <Logo />
      <h1 class="header__title">{{ t("table.enter your table number") }}</h1>
    </div>
    <div class="container-body">
      <div class="table-form">
        <van-field
          class="table-form__field"
          type="number"
          v-model="tableNumber"
          :placeholder="t('table.table number')"
        ></van-field>
        <div class="table-form__actions">
          <Button class="table-form__actions-btn" type="secondary">{{
            t("table.clear")
          }}</Button>
          <Button class="table-form__actions-btn" @click="confirmTable">{{
            t("table.confirm")
          }}</Button>
        </div>
      </div>
    </div>
    <GlobalPopup
      v-model:show="showPopup"
      :message="popupMessage"
      :type="popupType"
      @confirm="showPopup = false"
    />
  </div>
</template>

<script>
import Logo from "@/components/Logo.vue";
import TopNavigation from "@/components/TopNavigation.vue";
import { computed, ref, onMounted } from "vue";

import CartAPI from "@/api/cart";
import { useRouter } from "vue-router";
import { useI18n } from "vue-i18n";
export default {
  name: "Table",

  setup() {
    const { t, locale } = useI18n();
    const router = useRouter();

    const checkoutStore = useCheckoutStore();

    const cartAPI = new CartAPI();
    const tableNumber = ref("");
    const tables = ref([]);

    const showPopup = ref(false);
    const popupMessage = ref("");
    const popupType = ref("");
    const confirmTable = () => {
      if (!tableNumber.value) {
        checkoutStore.setTableNumber(null);
      } else {
        console.log("value", tableNumber.value);
        const table = tables.value.find(
          (table) => table.name === tableNumber.value
        );

        console.log("table", table);

        if (!table) {
          showPopup.value = true;
          popupType.value = "error";
          popupMessage.value = "Invalid table number";
          return;
        } else {
          if (table.isOccupied) {
            showPopup.value = true;
            popupType.value = "error";
            popupMessage.value = "Table is already occupied";
          } else {
            checkoutStore.setTableNumber(table);
          }
        }
      }
      router.push("/payment");
    };

    const getTables = async () => {
      const res = await cartAPI.list("table", { page: 1, limit: 999 });
      const { data } = res.data;
      console.log("Tables", data);
      tables.value = data;
    };

    onMounted(() => {
      getTables();
    });
    return {
      t,

      tableNumber,
      showPopup,
      popupMessage,
      popupType,
      confirmTable,
      tables,
    };
  },
};
</script>

<style src="@/assets/scss/table.scss" lang="scss" scoped></style>
