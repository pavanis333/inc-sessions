import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/inc-sessions/',
  server: {
    port: 3009
  }
})
