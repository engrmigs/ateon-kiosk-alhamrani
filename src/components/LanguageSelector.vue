<template>
  <div class="language-selector-component">
    <!-- Language Flag Button -->
    <div
      class="language-flag-btn"
      @click="showModal = true"
      :class="buttonClass"
    >
      <van-image :src="languageFlags[locale]" class="flag-img" fit="cover" />
    </div>

    <!-- Language Selection Modal -->
    <van-popup
      v-model:show="showModal"
      position="center"
      round
      :overlay="true"
      class="language-popup"
    >
      <div class="language-modal">
        <div class="language-modal__close" @click="showModal = false">
          <van-icon
            name="cross"
            size="32"
            style="cursor: pointer; margin: 1rem"
          />
        </div>
        <LanguageItems :key="key" />
      </div>
    </van-popup>
  </div>
</template>
<script setup>
import englishIcon from "@/assets/icons/usa.png";
import saudiIcon from "@/assets/icons/saudi.png";
import LanguageItems from "@/components/LanguageItems.vue";
import { ref, computed } from "vue";
import { useI18n } from "vue-i18n";

// Props
const props = defineProps({
  flagSize: {
    type: Number,
    default: 32,
  },
  buttonClass: {
    type: String,
    default: "",
  },
});

// Composables
const { t, locale } = useI18n();

const key = ref(0);
// Reactive data
const showModal = ref(false);

// Language flags mapping
const languageFlags = {
  EN: englishIcon,
  SA: saudiIcon,
};
</script>
<style>
.language-flag-btn {
  width: 20px;
  height: 20px;
  border-radius: 50%; /* make button itself circular */
  overflow: hidden; /* crop image into circle */
  display: flex;
  align-items: center;
  justify-content: center;
}

.flag-img {
  width: 100%;
  height: 100%;
  border-radius: 50%; /* extra safety */
}

.language-modal {
  background-color: white;
  padding: unset;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.language-popup {
  padding: 0rem 1rem 1rem 1rem;
  display: flex;

  align-items: center;
  justify-items: center;
}

.language-modal__close {
  background-color: #f5f5f5;
  padding: 0.25rem 1.5rem;
  border-bottom-left-radius: 20px;
  border-bottom-right-radius: 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  flex: 0 0 5%;
  padding-bottom: 1rem;
  width: 10vw;
}
@media screen and (min-width: 600px) and (max-width: 1079px) {
  .language-flag-btn {
    width: 40px;
    height: 40px;
  }

  .language-popup {
    padding: 0rem 1.5rem 1.5rem 1.5rem;
  }
}
@media screen and (min-width: 1080px) {
  .language-flag-btn {
    width: 50px;
    height: 50px;
  }

  .language-popup {
    padding: 0rem 2rem 2rem 2rem;
  }
}
</style>
