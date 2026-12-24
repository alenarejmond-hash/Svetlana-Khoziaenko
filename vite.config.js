import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  base: '/',
  plugins: [
    react(), 
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      // ДОБАВЛЯЕМ ЖЕСТКОЕ ИМЯ ДЛЯ ТЕЛЕФОНА (PWA):
      manifest: {
        name: 'Светлана Хозяенко',
        short_name: 'Светлана',
        theme_color: '#059669',
        icons: [
          { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icon-512.png', sizes: '512x512', type: 'image/png' }
        ]
      },
      workbox: {
        cleanupOutdatedCaches: true,
        globPatterns: ['**/*.{js,css,html,ico,svg,webp}'],
        runtimeCaching: [
          {
            urlPattern: /\/greeting\.mp3$/,
            handler: 'CacheFirst',
            options: {
              cacheName: 'audio-greeting-cache'
            }
          }
        ]
      }
    })
  ],
})