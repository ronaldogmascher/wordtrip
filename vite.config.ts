import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// The app is served from https://wordtrip-app.github.io/wordtrip/ on GitHub Pages.
const base = process.env.BASE_PATH ?? '/wordtrip/'

export default defineConfig({
  base,
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'icons/icon.svg'],
      manifest: {
        name: 'WordTrip',
        short_name: 'WordTrip',
        description: 'Aprenda vocabulário numa viagem de motorhome.',
        lang: 'pt-BR',
        start_url: base,
        scope: base,
        display: 'standalone',
        background_color: '#f8fafc',
        theme_color: '#0f766e',
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,json,woff2}'],
        // The dictionary (~16 MB) is downloaded on demand and cached by the app itself.
        globIgnores: ['data/**', '**/pdf*'],
        navigateFallback: 'index.html',
        // All course content ships inside the main bundle so it works offline; it passed Workbox's
        // 2 MB default with the B1 cities, so the limit is raised to keep it precached.
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
      },
    }),
  ],
})
