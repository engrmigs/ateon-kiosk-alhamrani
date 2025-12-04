<template>
  <div class="top-navigation">
    <div class="top-navigation__back" v-if="!hideBack" @click="back">
      <div class="top-navigation__back-icon">
        <van-image :src="backIcon" />
      </div>
      <div class="top-navigation__back-text">
        <h2>{{ t("back") }}</h2>
      </div>
    </div>
    <div class="top-navigation__title"></div>
    <div class="top-navigation__action" v-if="!hideLanguage">
      <LanguageSelector />
    </div>
    <div class="top-navigation__action" v-if="showSetup">
      <van-icon
        name="setting-o"
        class="setup-icon"
        @click="changeStore"
      ></van-icon>
    </div>
  </div>
</template>
<script>
import backIcon from "@/assets/icons/arrow-back.png";
import LanguageSelector from "./LanguageSelector.vue";
import { useI18n } from "vue-i18n";
import { useRouter } from "vue-router";
export default {
  name: "TopNavigation",
  props: {
    hideLanguage: {
      type: Boolean,
      default: false,
    },
    hideBack: {
      type: Boolean,
      default: false,
    },
    showSetup: {
      type: Boolean,
      default: false,
    },
  },
  setup() {
    const { t } = useI18n();
    const router = useRouter();

    const back = () => {
      let store = localStorage.getItem("changeStore");
      if (store === "true") {
        localStorage.setItem("changeStore", "false");
      }
      router.back();
    };

    const changeStore = () => {
      localStorage.setItem("changeStore", "true");
      router.push({ name: "Setup" });
    };
    return {
      t,
      backIcon,
      back,
      changeStore,
    };
  },
};
</script>

<style scoped>
.setup-icon {
  color: #fff;
  font-size: 20px;
}
.top-navigation {
  height: 5vh;
  min-height: 5vh;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 1.5rem;
}
.top-navigation__back {
  width: 20%;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
}
.top-navigation__back-text h2 {
  margin: 0;
  margin-top: -5px;
  margin-left: 10px;
  font-size: 1rem;
}
.top-navigation__title {
  width: 60%;
  text-align: center;
}
.top-navigation__action {
  width: 20%;
  text-align: right;
  display: flex;
  align-items: flex-end;
  gap: 0.5rem;
  justify-content: flex-end;
}

/* Tablet */
@media screen and (min-width: 600px) and (max-width: 1079px) {
  .top-navigation {
    padding: 1.2rem 1.8rem;
  }
  
  .top-navigation__back-text h2 {
    font-size: 1.3rem;
  }
  
  .setup-icon {
    font-size: 1.5rem;
  }
}

/* Desktop */
@media screen and (min-width: 1080px) {
  .top-navigation__back-text h2 {
    font-size: 2rem;
  }
  .setup-icon {
    color: #fff;
    font-size: 3rem;
  }
}
</style>
