import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// base must match the GitHub Pages sub-path: https://<user>.github.io/remix-campus-hub/
export default defineConfig({
  base: '/remix-campus-hub/',
  plugins: [react()],
})
