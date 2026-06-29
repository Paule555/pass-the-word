import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Relative base so the static build also works when opened from a subfolder
// (z. B. GitHub Pages) oder lokal aus dem dist-Ordner serviert.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
