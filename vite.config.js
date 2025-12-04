import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

import AutoImport from "unplugin-auto-import/vite";
import Components from "unplugin-vue-components/vite";
import { VantResolver } from "@vant/auto-import-resolver";

import { resolve, dirname } from "node:path";
import VueI18nPlugin from "@intlify/unplugin-vue-i18n/vite";

export default defineConfig({
  plugins: [
    vue(),

    AutoImport({
      imports: [
        "vue",         // ref, reactive, computed, etc.
        "vue-router",  // useRouter, useRoute
        "pinia",       // defineStore, storeToRefs
        "vue-i18n",    // useI18n
      ],
      dirs: [
        "src/stores",  // auto-import anything exported here
      ],
      resolvers: [VantResolver()],
      include: [/\.vue$/, /\.vue\?/, /\.ts$/, /\.js$/],
    }),

    Components({
      resolvers: [VantResolver()],
      include: [/\.vue$/, /\.vue\?/],
    }),

    VueI18nPlugin({
      include: resolve(
        dirname(fileURLToPath(import.meta.url)),
        "./src/i18n/locales/**"
      ),
    }),
  ],

  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },

  server: {
    port: 3000,
    host: true,
  },

  build: {
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks: {
          "vue-vendor": ["vue", "vue-router", "pinia"],
          "ui-vendor": ["vant"],
          "capacitor-vendor": [
            "@capacitor/core",
            "@capacitor/app",
            "@capacitor/browser",
            "@capacitor/keyboard",
            "@capacitor/network",
            "@capacitor/screen-orientation",
            "@capacitor/splash-screen",
          ],
          "i18n-vendor": ["vue-i18n"],
          "utils-vendor": [
            "axios",
            "dayjs",
            "lodash.debounce",
            "swiper",
            "v-calendar",
            "vue-awesome-paginate",
            "vue-select",
            "vue-tel-input",
          ],
        },
      },
    },
  },
});
