// Tasarım token'ları — ekran görüntüsündeki siteye göre.
// Artı Poz'daki gibi inline style objeleri kullanıyoruz (CSS class değil).
export const theme = {
  bg: '#F4F2EC',       // sayfa arka planı (kırık beyaz)
  ink: '#141414',      // ana metin / logo
  muted: '#6E6C65',    // ikincil metin
  border: '#E2DFD5',
  surface: '#FFFFFF',
  pill: '#141414',     // "Paylaş" gibi dolgulu pill buton
  font: {
    display: "'Archivo Black', 'Archivo', sans-serif", // logo, ağır başlıklar
    body: "'Archivo', sans-serif",                       // gövde metni, nav
    serif: "'Playfair Display', serif",                  // eser başlıkları (opsiyonel vurgu)
  },
}
