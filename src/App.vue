<script setup>
import { RouterView } from "vue-router";
import { onMounted, onUnmounted } from "vue";
import { ScreenOrientation } from "@capacitor/screen-orientation";
// import { useLanguageStore } from "@/stores/language";

// const languageStore = useLanguageStore()

// Lock screen orientation to portrait on mobile devices
const lockOrientation = async () => {
  try {
    await ScreenOrientation.lock({ orientation: "portrait" });
    console.log("Screen orientation locked to portrait");
  } catch (error) {
    console.warn("Could not lock screen orientation:", error);
  }
};

// Listen for orientation changes
const handleOrientationChange = () => {
  // Re-lock orientation if it changes
  if (window.innerHeight < window.innerWidth && window.innerWidth < 1080) {
    lockOrientation();
  }
};

onMounted(async () => {
  // Initialize language from localStorage
  // languageStore.initializeLanguage();
  
  // Lock orientation on mount
  await lockOrientation();
  
  // Add orientation change listener for web
  window.addEventListener('orientationchange', handleOrientationChange);
  window.addEventListener('resize', handleOrientationChange);
});

onUnmounted(() => {
  window.removeEventListener('orientationchange', handleOrientationChange);
  window.removeEventListener('resize', handleOrientationChange);
});
</script>

<template>
  <div id="app">
    <main>
      <transition name="fade" mode="out-in">
        <router-view />
      </transition>
    </main>
  </div>
</template>

<style lang="scss">
// @import '@/assets/styles/colors.css';

body,
html {
  margin: 0;
  padding: 0;
  height: 100%;
  min-height: 100vh;
}

#app {
  font-family: "Montserrat-Regular", sans-serif !important;
  height: 100vh;
  min-height: 100vh;
  background: var(--color-bg-primary);
}

main {
  height: 100%;
  min-height: 100vh;
  background: var(--color-bg-primary);
}

h1,
h2,
h3,
h4,
h5,
h6 {
  font-family: "Montserrat-Bold", sans-serif !important;
}

@font-face {
  font-family: "Montserrat-Regular";
  font-style: normal;
  font-weight: normal;
  src: url("@/assets/fonts/Montserrat-Regular.ttf") format("truetype");
}

@font-face {
  font-family: "Montserrat-Bold";
  font-style: bold;
  font-weight: bold;
  src: url("@/assets/fonts/Montserrat-Bold.ttf") format("truetype");
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
.fade-enter-to,
.fade-leave-from {
  opacity: 1;
}

.header__title {
  font-size: 6rem !important;
}

/* Tablet Responsive Styles */
@media screen and (min-width: 600px) and (max-width: 1079px) {
  .header__title {
    font-size: 2.5rem !important;
  }
  
  body, html {
    font-size: 16px;
  }
}

/* Desktop Responsive Styles */
@media screen and (min-width: 1080px) {
  .header__title {
    font-size: 6rem !important;
  }
}
</style>
