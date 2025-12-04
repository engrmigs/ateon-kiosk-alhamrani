<template>
  <div class="default-container">
    <div class="container-body">
      <van-form
        validate-trigger="onChange"
        ref="otpForm"
        class="mt-2"
        :key="smsKey"
      >
        <div class="setup-title">{{ t("otp.enter one time pin") }}</div>
        <div class="setup-subtitle">
          {{
            t("otp.the one-time pin verification sent to your mobile number")
          }}
        </div>
        <OtpField
          class="otp-field"
          @otp-complete="handleCode"
          :errorOtp="errorOtp"
          @resetOtpError="() => (errorOtp.value = false)"
        ></OtpField>
        <Button
          class="setup-submit"
          block
          :disabled="disableVerify"
          :loading="proceedLoading"
          @click="verify"
          >{{ t("setup.proceed") }}</Button
        >
        <div class="setup-subtitle">
          {{ t("otp.didnt receive a verification code") }}
        </div>
        <div
          class="setup-subtitle"
          :class="{ 'disabled-text': !canResendOtp }"
          @click="canResendOtp && resendOtp"
        >
          {{ t("otp.resend otp code in") }} <span>{{ mm }}:{{ ss }}</span>
        </div>
      </van-form>
    </div>

    <div class="version">v.1</div>
  </div>
</template>

<script>
import OtpField from "@/components/OtpField.vue";

import AuthAPI from "@/api/login";
import { onBeforeUnmount, onMounted } from "vue";

export default {
  name: "Otp Form",
  setup() {
    const { t } = useI18n();
    const router = useRouter();
    const checkoutStore = useCheckoutStore();
    const authAPI = new AuthAPI();

    const otpCode = ref("");
    const errorOtp = ref(false);

    const proceedLoading = ref(false);
    const handleCode = (code) => {
      otpCode.value = code;
      console.log("code", code);
    };

    const durationMs = ref(3 * 60 * 1000);
    const remainingMs = ref(3 * 60 * 1000);
    const timer = ref(null);
    const endAt = ref(0);

    const disableVerify = computed(() => {
      return otpCode.value.length < 6;
    });
    const totalSeconds = computed(() => {
      return Math.ceil(remainingMs.value / 1000);
    });
    const mm = computed(() => {
      return String(Math.floor(totalSeconds.value / 60)).padStart(2, "0");
    });
    const ss = computed(() => {
      return String(totalSeconds.value % 60).padStart(2, "0");
    });

    const canResendOtp = computed(() => {
      return remainingMs.value === 0;
    });
    const startTimer = () => {
      clearInterval(timer.value); // stop any running timer
      remainingMs.value = durationMs.value;
      endAt.value = Date.now() + remainingMs.value;
      timer.value = setInterval(() => {
        tick();
      }, 250);
    };

    const tick = () => {
      const now = Date.now();
      const timeLeft = endAt.value - now;
      remainingMs.value = timeLeft > 0 ? timeLeft : 0; // ⬅ ensures no negative
      if (remainingMs.value === 0) {
        clearInterval(timer.value);
      }
    };

    const resendOtp = async () => {
      if (mm.value == "00" && ss.value == "00") {
        let credentials = checkoutStore.getCredentials();

        const options = {
          mobileNumber: credentials.mobileNumber,
          storeCode: credentials.storeCode,
        };
        const res = await authAPI.save("verify", options);

        startTimer();
      }
    };

    const verify = async () => {
      proceedLoading.value = true;
      let credentials = checkoutStore.getCredentials();

      const options = {
        mobileNumber: credentials.mobileNumber,
        storeCode: credentials.storeCode,
        otp: otpCode.value,
      };
      const res = await authAPI.save("verify", options);

      if ([200, 201].includes(res.status)) {
        const { data } = res.data;

        console.log("res", data);
        checkoutStore.saveKioskInfo(data);
        checkoutStore.clearCredentials();
        router.push("/");
      }

      proceedLoading.value = false;
    };
    onBeforeUnmount(() => {
      clearInterval(timer.value);
    });
    onMounted(() => {
      endAt.value = Date.now() + remainingMs.value;
      timer.value = setInterval(() => {
        tick();
      }, 250);
    });

    return {
      t,
      otpCode,
      errorOtp,
      handleCode,
      startTimer,
      tick,
      mm,
      ss,
      totalSeconds,
      durationMs,
      remainingMs,
      timer,
      endAt,
      canResendOtp,
      disableVerify,
      resendOtp,
      verify,
      proceedLoading,
    };
  },
};
</script>

<style src="@/assets/scss/setup.scss" lang="scss" scoped></style>
