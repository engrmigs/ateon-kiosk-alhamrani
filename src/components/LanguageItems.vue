<template>
  <div class="language-container">
    <h3 class="language-title">{{ t("languages.languages") }}</h3>
    <div class="language-items">
      <div
        class="language-item-wrapper"
        v-for="(locale, index) in locales"
        :key="index"
      >
        <div class="language-icon" v-if="selectedLocale == locale.id">
          <van-image :src="activeLanguage" class="active-lang-icon"></van-image>
        </div>
        <div
          class="language-item"
          @click="onSelect(locale)"
          :class="{ 'active-language': selectedLocale == locale.id }"
        >
          <div>{{ t(locale.name) }}</div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import activeLanguage from "@/assets/icons/active-language-icon.png";
import { computed, ref, onMounted } from "vue";
import { useI18n } from "vue-i18n";

export default {
  name: "Language",
  setup() {
    const { t, locale } = useI18n();
    const selectedLocale = ref("EN");

    const locales = computed(() => [
      { id: "EN", name: t(`languages.english`) },
      { id: "SA", name: t(`languages.arabic`) },
    ]);

    const setLang = (val) => {
      if (typeof window !== "undefined") {
        localStorage.setItem("lang", val);
      }
      selectedLocale.value = val;
      locale.value = val;
    };

    const onSelect = (action) => {
      setLang(action.id);
    };

    onMounted(() => {
      if (typeof window !== "undefined") {
        const saved = localStorage.getItem("lang") || "EN";
        setLang(saved);
      }
    });

    return {
      t,
      onSelect,
      locales,
      selectedLocale,
      activeLanguage,
    };
  },
};
</script>

<style scoped>
.language-container {
  padding: 1rem;
  display: flex;
  flex-direction: column;
  text-align: center;
  align-items: stretch;
}
.language-title {
  font-size: 1rem;
  margin-bottom: 1rem;
}
.language-items {
  display: flex;
  flex-direction: row;
  gap: 1rem;
}

.language-item-wrapper {
  flex: 1;
  position: relative;
  display: flex;
  align-items: stretch;
}

.language-item {
  flex: 1;
  border: 1px solid transparent;
  padding: 0.5rem;
  border-radius: 8px;
  background-color: #fff;
  box-shadow: 0px 0px 5px 0px #00000040;
  font-size: 1rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 25vw;
}
.active-language {
  border: 1px solid #4251d2;
  font-weight: 900;
}

.active-lang-icon {
  height: 20px;
  width: 20px;
}
.language-icon {
  position: absolute;
  top: -10px;
  right: 10px;
}

@media screen and (min-width: 600px) and (max-width: 1079px) {
  .language-item {
    padding: 1rem;
    border-radius: 16px;
    font-size: 1.1rem;
  }
  .active-lang-icon {
    height: 30px;
    width: 30px;
  }
  .language-icon {
    position: absolute;
    top: -15px;
    right: 10px;
  }

  .language-title {
    font-size: 1.2rem;
  }

  .language-item {
    border: 3px solid transparent;
  }
  .active-language {
    border: 3px solid #4251d2;
  }
}
@media screen and (min-width: 1080px) {
  .active-lang-icon {
    height: 50px;
    width: 50px;
  }
  .language-container {
    padding: 2rem;
  }
  .language-title {
    font-size: 2.5rem;
    margin-bottom: 4rem;
  }
  .language-items {
    gap: 2rem;
  }

  .language-item {
    padding: 1rem 0.5rem;
    border: 3px solid transparent;
    border-radius: 16px;
    font-size: 2rem;
  }
  .language-icon {
    position: absolute;
    top: -30px;
    right: 20px;
  }

  .language-item {
    border: 3px solid transparent;
  }
  .active-language {
    border: 3px solid #4251d2;
  }
}
</style>
