import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': 'http://127.0.0.1:5000',
      '/uploads': 'http://127.0.0.1:5000',
      '/v1/kernel-access/login': 'http://127.0.0.1:5000',
      '/v1/kernel-access/logs': 'http://127.0.0.1:5000',
    },
  },
})
