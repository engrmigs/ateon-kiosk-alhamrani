<template>
  <van-popup
    v-model:show="localShowPopup"
    :overlay="false"
    :style="{ width: '100%', height: '100%' }"
    class="popup-modal"
  >
    <div class="popup-content">
      <van-icon
        v-if="banner?.displayTrigger == 'exit_intent'"
        name="cross"
        size="32"
        class="popup-close"
        @click="localShowPopup = false"
      />
      <!-- Image -->
      <van-image
        v-if="
          banner?.media?.[0]?.url &&
          ['popup', 'image'].includes(banner.adFormat)
        "
        :src="banner.media[0].url"
        @click="localShowPopup = false"
        class="popup-image"
        fit="cover"
      />

      <!-- Carousel -->
      <swiper
        @click="localShowPopup = false"
        v-if="banner.adFormat === 'carousel' && banner.media?.length"
        :modules="modules"
        :slides-per-view="1"
        :space-between="0"
        :loop="true"
        :speed="1000"
        :pagination="{
          clickable: true,
          horizontalClass: 'custom-pagination',
        }"
        :autoplay="{
          delay: 3000,
          disableOnInteraction: false,
          pauseOnMouseEnter: false,
          waitForTransition: true,
        }"
        class="carousel-swiper"
      >
        <swiper-slide
          v-for="(content, vIndex) in banner.media"
          :key="content._id"
          class="carousel-slide"
        >
          <van-image :src="content.url" fit="cover" class="carousel-image" />
        </swiper-slide>
      </swiper>

      <!-- Video -->
      <video
        @click="localShowPopup = false"
        v-if="
          banner.adFormat === 'video' &&
          getFileExtension === 'mp4' &&
          banner.media?.length
        "
        class="popup-video"
        autoplay
        loop
        muted
        playsinline
      >
        <source :src="banner.media[0].url" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <van-image
        v-if="
          banner.adFormat === 'video' &&
          getFileExtension === 'gif' &&
          banner.media?.length
        "
        :src="banner.media[0].url"
        class="popup-image"
        fit="cover"
      />
    </div>
  </van-popup>
</template>

<script>
import { Swiper, SwiperSlide } from "swiper/vue";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { computed, ref, watch } from "vue";

export default {
  name: "PopupBanner",
  props: {
    banner: {
      type: Object,
      default: null,
    },
    show: {
      type: Boolean,
      default: false,
    },
  },
  emits: ["update:show"],

  components: {
    Swiper,
    SwiperSlide,
  },
  setup(props, { emit }) {
    const localShowPopup = computed({
      get: () => props.show,
      set: (value) => emit("update:show", value),
    });

    const getFileExtension = computed(() => {
      return props.banner.media[0].url.split(".").pop().toLowerCase();
    });

    watch(localShowPopup, (newVal) => {
      if (newVal && props.banner) {
        // Close popup after banner duration or default to 3 seconds

        if (props.banner.adFormat === "popup") {
          setTimeout(
            () => {
              localShowPopup.value = false;
            },
            Number(props.banner.popupDuration || 3) * 1000
          );
        }
      }
    });

    return {
      localShowPopup,
      getFileExtension,
      modules: [Navigation, Pagination, Autoplay],
    };
  },
};
</script>

<style lang="scss" scoped>
.van-popup,
.van-popup--center {
  max-width: unset !important;
}

.popup-modal {
  :deep(.van-popup) {
    background: transparent;
    box-shadow: none;
    margin: 0 !important;
    padding: 0 !important;
    max-width: unset !important;
  }

  .popup-content {
    width: 100%;
    height: 100%;
    position: relative;
  }

  .popup-close {
    position: absolute;
    top: 20px;
    right: 20px;
    color: white;
    cursor: pointer;
    z-index: 2;
    background: rgba(0, 0, 0, 0.5);
    border-radius: 50%;
    padding: 8px;
    transition: all 0.2s ease;

    &:hover {
      background: rgba(0, 0, 0, 0.7);
      transform: scale(1.1);
    }
  }

  :deep(.popup-image) {
    width: 100%;
    height: 100%;

    .van-image {
      width: 100%;
      height: 100%;
    }

    .van-image__img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  .popup-video {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .carousel-swiper {
    width: 100%;
    height: 100%;

    :deep(.swiper) {
      width: 100%;
      height: 100%;
    }

    :deep(.swiper-wrapper) {
      width: 100%;
      height: 100%;
    }

    :deep(.custom-pagination) {
      position: absolute;
      bottom: 20px;
      right: 20px;
      left: auto;
      width: auto;
      display: flex;
      gap: 8px;
      padding: 8px;
      background: rgba(0, 0, 0, 0.3);
      border-radius: 20px;

      .swiper-pagination-bullet {
        width: 8px;
        height: 8px;
        margin: 0;
        background: rgba(255, 255, 255, 0.5);
        opacity: 1;

        &-active {
          background: white;
        }
      }
    }
  }

  .carousel-slide {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;

    .carousel-image {
      width: 100%;
      height: 100%;

      :deep(.van-image) {
        width: 100%;
        height: 100%;
      }

      :deep(.van-image__img) {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
    }
  }
}
</style>
