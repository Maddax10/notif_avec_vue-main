import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
    VitePWA({
      registerType: "autoUpdate",
      injectRegister: null,
      manifest: {
        name: "Demo pwa avec vue",
        short_name: "Description cette app",
        theme_color: "#FF0000",
        background_color: "#000000",
        display: "standalone",
        orientation: "portrait",
        start_url: "/",
        icons: [
          {
            src: "icons/favicon-16x16.png",
            type: "image/png",
            sizes: "16x16"
          },
           {
            src: "icons/favicon-256x256.png",
            type: "image/png",
            sizes: "256x256",
            purpose: "any maskable"
          }
        ]

      },
      devOptions: {
        enabled: true, //activate le component PWA en dev
      }
    })
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
})
