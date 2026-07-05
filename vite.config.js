import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Base is './' so the built files work no matter what sub-path
// they're hosted on (Vercel, Netlify, GitHub Pages, etc.)
export default defineConfig({
  plugins: [react()],
  base: './',
})
