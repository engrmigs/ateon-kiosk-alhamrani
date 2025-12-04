import { createApp } from "vue";
import { createPinia } from "pinia";
import { SwipeCell } from "vant";
import "vant/lib/index.css";

import App from "./App.vue";
import router from "./router";
import i18n from "./i18n";

import GlobalPopup from "@/components/GlobalPopup.vue";

import "vue-awesome-paginate/dist/style.css";
import "vue-tel-input/vue-tel-input.css";

// Import global styles and colors
// import './assets/styles/main.css'
// import './assets/styles/kiosk.scss'
// import './assets/styles/utilities.scss'

import "@abdulrysr/saudi-riyal-new-symbol-font/style.css";

// Initialize theme system
import { initializeTheme } from "./utils/theme.js";
initializeTheme();

const app = createApp(App);
const pinia = createPinia();

app.use(pinia);
app.use(router);
app.use(i18n);
app.use(SwipeCell);
app.component("GlobalPopup", GlobalPopup);
app.mount("#app");
//
