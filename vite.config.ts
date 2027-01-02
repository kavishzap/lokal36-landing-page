import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  // every page of the site. The last three are drawn by src/pages/page.ts
  build: { rollupOptions: { input: ['index.html', 'about.html', 'privacy.html', 'terms.html'] } },
})
