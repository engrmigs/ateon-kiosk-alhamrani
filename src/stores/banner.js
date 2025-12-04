import { defineStore } from "pinia";
import { get } from "vant/es/utils";
import { ref, computed } from "vue";

export const useBannerStore = defineStore("banner", () => {
  const banners = ref([]);

  const saveBanners = (newBanners) => {
    banners.value = newBanners;
  };

  const saveBannersToLocalStorage = () => {
    localStorage.setItem("banners", JSON.stringify(banners.value));
  };

  const clearBanners = () => {
    banners.value = null;
    localStorage.removeItem("banners");
  };

  const loadBannersFromStorage = () => {
    try {
      const savedBanners = localStorage.getItem("banners");
      if (savedBanners) {
        banners.value = JSON.parse(savedBanners);
      }
    } catch (error) {
      console.error("Error loading banners from storage:", error);
      clearBanners();
    }
  };
  const getBanners = () => banners.value;

  const getAdBanners = computed(() => {
    return banners.value.filter(banner => banner.adFormat === 'banner');
  });

  const getPopup = computed(() => {
    return banners.value.filter(banner => banner.adFormat === 'popup');
  });
  const getCarousel = computed(() => {
    return banners.value.filter(banner => banner.adFormat === 'carousel');
  });
  const getVideo = computed(() => {
    return banners.value.filter(banner => banner.adFormat === 'video');
  });

  const getImageBanners = computed(() => {
    return banners.value.filter(banner => banner.adFormat === 'image');
  });
  return {
    saveBanners,
    saveBannersToLocalStorage,
    loadBannersFromStorage,
    clearBanners,
    getBanners,
    getAdBanners,
    getPopup,
    getCarousel,
    getVideo,
    getImageBanners
  };
});
