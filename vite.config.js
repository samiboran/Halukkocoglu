import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// NOT: base:'/' -> özel domain bağlanınca (Artı Poz'daki gibi) böyle kalmalı.
// Eğer GitHub Pages'te alt klasör olarak yayınlanacaksa (ör. username.github.io/haluk-kocoglu-site)
// base'i '/haluk-kocoglu-site/' yap.
export default defineConfig({
  plugins: [react()],
  base: '/',
})
