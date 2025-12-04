<template>
  <div class="default-container">
    <TopNavigation :hideBack="true" :hideLanguage="true" :showSetup="true" />
    <div class="header" @click="goToDefault">
      <Logo />
      <!-- <van-image :src="projectInfo.logoUrl" class="logo" /> -->
      <h1 class="header__title">{{ t("welcome.welcome to") }}</h1>
      <h1 class="header__title">{{ projectInfo.name }}</h1>
      <!-- <van-image :src="logoText" class="logo-brand" /> -->
    </div>
    <div class="ad-banner" v-if="adBanner">
      <van-icon
        name="cross"
        size="24"
        class="ad-banner__close"
        @click="hideAdBanner"
      />
      <van-image :src="adBanner" class="ad-banner__image" fit="cover" />
    </div>
    <PopupBanner v-model:show="showPopup" :banner="popupBannerData" />
  </div>
</template>

<style lang="scss" scoped>
.ad-banner {
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  z-index: 10;

  :deep(.van-image) {
    width: 100%;
    display: block;
  }

  &__image {
    width: 100%;
    height: auto;
    max-height: 25vh;
  }

  &__close {
    position: absolute;
    top: 10px;
    right: 10px;
    color: white;
    cursor: pointer;
    z-index: 2;
    background: rgba(0, 0, 0, 0.5);
    border-radius: 50%;
    padding: 6px;
    transition: all 0.2s ease;

    &:hover {
      background: rgba(0, 0, 0, 0.7);
      transform: scale(1.1);
    }
  }
}
</style>

<script>
import logo from "@/assets/icons/ateon-logo.png";
import logoText from "@/assets/icons/ateon-logo-text.png";

import Logo from "@/components/Logo.vue";
import PopupBanner from "@/components/PopupBanner.vue";
import AuthAPI from "@/api/login";
import BannerAPI from "@/api/banner";
import { onMounted } from "vue";
import { useRouter } from "vue-router";
import { useI18n } from "vue-i18n";
import { useBannerStore } from "@/stores/banner";
import { useCheckoutStore } from "@/stores/checkout";

export default {
  name: "Welcome",
  setup() {
    const { t } = useI18n();
    const router = useRouter();
    const checkoutStore = useCheckoutStore();
    const bannerStore = useBannerStore();
    const authAPI = new AuthAPI();
    const bannerAPI = new BannerAPI();

    const projectInfo = ref({
      logoUrl: logo,
      name: "Ateon",
    });

    const showAdBanner = ref(true);
    const adBanner = computed(() => {
      let banners = bannerStore.getBanners();

      if (banners?.[0]?.adFormat === "banner" && showAdBanner.value) {
        return banners?.[0]?.media?.[0]?.url;
      } else {
        return null;
      }
    });

    const hideAdBanner = () => {
      showAdBanner.value = false;
    };

    const showPopup = ref(false);
    const popupBannerData = computed(() => {
      let banners = bannerStore.getBanners();
      let popupBanner = null;
      if (
        ["popup", "image", "carousel", "video"].includes(banners?.[0]?.adFormat)
      ) {
        popupBanner = banners?.[0];
      }
      if (popupBanner) {
        showPopup.value = true;
      } 
      return popupBanner || null;
    });

    // watch(popupBanner, (newVal) => {
    //   if (newVal) {
    //     showPopup.value = true;
    //   }
    // });

    const authorize = async () => {
      let kiosk = checkoutStore.getKioskInfo();
      try {
        const res = await authAPI.save("authorize", {
          projectId: kiosk.projectId,
          branchId: kiosk.branches?.[0]?._id,
        });

        console.log("res", res.data.data.token);
        checkoutStore.saveToken(res.data.data.token);
      } catch (err) {}
    };

    const goToDefault = async () => {
      await authorize();

      router.push({ name: "Dine In Options" });
    };
    const getBanners = async () => {
      const res = await bannerAPI.list("banner", {
        page: 1,
        limit: 999,
        sortBy: "createdAt",
        order: "desc",
        placement: "welcome_screen",
      });
      const { data } = res.data;

      console.log("banners===", data);

      bannerStore.saveBanners(data);
    };

    onBeforeMount(() => {
      checkoutStore.loadCartFromStorage();

      console.log("kiosk info", checkoutStore.getKioskInfo());
      if (checkoutStore.getKioskInfo() === null) {
        router.push({ name: "Setup" });
      }
    });

    onMounted(async () => {
      localStorage.setItem("isKiosk", "false");
      // if true, website
      // if false, kiosk
      checkoutStore.clearCart();

      await authorize();
      console.log("project info", checkoutStore.getProjectInfo());
      projectInfo.value = checkoutStore.getProjectInfo();

      await getBanners();
    });

    return {
      t,
      logo,
      logoText,
      goToDefault,
      projectInfo,
      adBanner,
      popupBannerData,
      showPopup,
      hideAdBanner,
    };
  },
};
</script>

<style src="@/assets/scss/welcome.scss" lang="scss" scoped></style>
