<template>
  <div class="default-container">
    <TopNavigation :hideLanguage="true" :hideBack="!changeStore" />
    <div class="container-body">
      <van-form
        validate-trigger="onChange"
        ref="loginForm"
        class="mt-2"
        :key="smsKey"
      >
        <div class="setup-title">
          {{ t(changeStore ? "setup.change store" : "setup.supervisor login") }}
        </div>
        <p class="setup-label">
          {{ t("setup.store code") }}<span class="setup-required"> *</span>
        </p>
        <van-field
          class="setup-field"
          v-model="storeCode"
          name="storecode"
          :placeholder="t('setup.enter store code')"
          pattern="[a-zA-Z0-9]+"
          :rules="[{ required: true, message: t('setup.required field') }]"
          @keypress="alphaNumeric($event)"
        />

        <p class="setup-label">
          {{ t("setup.mobile number") }}<span class="setup-required"> *</span>
        </p>
        <div class="setup-phone">
          <van-button plain @click="showCountryCode = true" class="mobile-code">
            <div class="setup-phone-code">
              <img
                class="flag-option"
                style="width: 20px; height: 15px"
                :src="`https://flagcdn.com/24x18/${selectedCode.code?.toLowerCase()}.png`"
              />
              <span class="ml-3">{{ selectedCode.dialCode }}</span>
            </div>
          </van-button>
          <van-field
            class="setup-field"
            v-model="phone"
            type="digit"
            name="phone"
            :placeholder="t('setup.enter mobile number')"
            :rules="[{ required: true, message: t('setup.required field') }]"
          />
        </div>

        <Button
          class="setup-submit"
          block
          :disabled="disableSMSSend"
          :loading="proceedLoading"
          @click="proceed"
          >{{ t("setup.proceed") }}</Button
        >
      </van-form>
    </div>

    <div class="version">v.1</div>
    <van-popup
      v-model:show="showCountryCode"
      round
      :style="{
        padding: '40px 25px',
        width: '400px',
        marginTop: '-50px',
      }"
      closeable
      :close-on-click-overlay="false"
      close-icon="close"
      @click-close-icon="showCountryCode = false"
    >
      <div style="height: 350px; width: 100%; overflow-y: scroll" class="mt-10">
        <div v-for="(item, index) in countryCodes" :key="index">
          <div
            class="mb-3 d-flex flex-row"
            @click="selectCode(item)"
            :class="item.dialCode == selectedCode.dialCode ? 'text-bold' : ''"
          >
            <img
              class="flag-option"
              style="width: 20px; height: 15px"
              :src="`https://flagcdn.com/24x18/${item.code?.toLowerCase()}.png`"
            />
            <span class="ml-3">{{ item.dialCode }} {{ item.name }}</span>
          </div>

          <van-divider />
        </div>
      </div>
    </van-popup>
    <GlobalPopup
      v-model:show="showPopup"
      :message="popupMessage"
      :type="popupType"
      @confirm="showPopup = false"
    />
  </div>
</template>

<script>
import AuthAPI from "@/api/login";
import { onMounted } from "vue";

import { countryCodes } from "@/utility/countryCodeList";
import { alphaNumeric } from "@/utility/static";
export default {
  name: "Welcome",
  setup() {
    const { t } = useI18n();
    const router = useRouter();
    const checkoutStore = useCheckoutStore();
    const authAPI = new AuthAPI();

    const storeCode = ref("");
    const phone = ref("");

    const smsKey = ref(0);
    const sendSMSLoading = ref(false);
    const showCountryCode = ref(false);

    const proceedLoading = ref(false);
    const showPopup = ref(false);
    const popupMessage = ref("");
    const popupType = ref("");
    const changeStore = computed(() => {
      let store = localStorage.getItem("changeStore");
      if (!store) {
        return false;
      } else {
        return store && store === "true";
      }
    });
    const selectCode = (code) => {
      selectedCode.value = code;
      showCountryCode.value = false;
    };
    const selectedCode = ref({
      name: "Saudi Arabia",
      dialCode: "+966",
      code: "SA",
      flag: "🇸🇦",
    });
    const disableSMSSend = computed(() => {
      return !storeCode.value || !phone.value;
    });

    const proceed = async () => {
      proceedLoading.value = true;
      const options = {
        storeCode: storeCode.value,
        mobileNumber: selectedCode.value.dialCode + " " + phone.value,
      };
      const res = await authAPI.save("verify", options);

      console.log("res", res);

      if ([200, 201].includes(res.status)) {
        checkoutStore.saveCredentials(options);
        router.push("/otp");
      } else {
        showPopup.value = true;
        popupType.value = "error";
        popupMessage.value = res?.response?.data?.data?.description;
      }

      proceedLoading.value = false;
    };
    onMounted(() => {
      localStorage.setItem("isKiosk", "false");
      // if true, website
      // if false, kiosk
      checkoutStore.loadCartFromStorage();
    });

    return {
      t,
      storeCode,
      phone,
      smsKey,
      selectedCode,
      sendSMSLoading,
      disableSMSSend,
      showCountryCode,
      countryCodes,
      selectCode,
      alphaNumeric,
      proceed,
      changeStore,
      proceedLoading,
      showPopup,
      popupMessage,
      popupType,
    };
  },
};
</script>

<style src="@/assets/scss/setup.scss" lang="scss" scoped></style>
