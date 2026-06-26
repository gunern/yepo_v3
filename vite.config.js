import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    host: true, // Allows access from outside the VM
    open: false  // Set to false since 'open' won't work on a headless VM
  },
  preview: {
    port: 3000,
    host: true
  }
})
