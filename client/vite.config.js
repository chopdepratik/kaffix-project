import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'https://faithful-health-d9958ed665.strapiapp.com',
        changeOrigin: true,
      },
      '/uploads': {
        target: 'https://faithful-health-d9958ed665.strapiapp.com',
        changeOrigin: true,
      },
    },
  },
})
