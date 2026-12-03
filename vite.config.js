import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Vercel and Netlify serve the site from the root (/).
  // GitHub Pages serves it from /react-money-builder/.
  // Vercel sets VERCEL and Netlify sets NETLIFY when they build, so we check for those.
  base: process.env.VERCEL || process.env.NETLIFY ? '/' : '/react-money-builder/',
})
