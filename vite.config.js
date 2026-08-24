import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages'te samiboran.github.io/Halukkocoglu/ altında yayınlanıyor
// (repo adı: samiboran/Halukkocoglu). Özel domain bağlanırsa (Artı Poz'daki
// gibi) base:'/' olarak geri alınmalı.
export default defineConfig({
  plugins: [react()],
  base: '/Halukkocoglu/',
})
