import { createI18n } from "vue-i18n";
import EN from "./locales/EN.json";
import SA from "./locales/SA.json";

export default createI18n({
  locale: localStorage.getItem('lang') || 'EN',
  fallbackLocale: 'EN',
  messages: { EN, SA },
  legacy: false,
  globalInjection: true,
});