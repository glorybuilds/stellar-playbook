import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: './',
  plugins: [react()],
  define: { global: 'globalThis' },
  build: {
    // @stellar/stellar-sdk is ~940 kB minified. It lives in its own chunk that
    // is loaded on demand (only when Learn or Verified Handles is opened), so
    // the landing page stays ~180 kB. The raised limit acknowledges that one
    // known, lazy-loaded vendor chunk instead of warning forever.
    chunkSizeWarningLimit: 1000,
  },
})
