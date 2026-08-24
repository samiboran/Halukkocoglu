# Haluk Koçoğlu — Sculpture · Ceramics

Babana ait heykel/seramik portföy sitesi. Stack ve düzen [[Artı Poz]] projesindeki
(samiboran/artipozstudio) kalıp izlenerek kuruldu: React + Vite (plain JS),
react-router-dom, inline style + `src/lib/theme.js` token dosyası, Supabase
(sonradan bağlanacak), GitHub Pages + `gh-pages` ile deploy.

## Yapılanlar
- [x] Proje iskeleti (Vite + React + react-router-dom)
- [x] `src/lib/theme.js` — ekran görüntüsündeki renk/font token'ları
- [x] Navbar — logo, WORKS/ABOUT/EXHIBITIONS, "Paylaş" pill buton
- [x] Hero — tam genişlik koyu fotoğraf + "LATEST WORK" başlığı
- [x] Selected Works grid (4'lü, mock veriyle)
- [x] Footer — About / Exhibitions / Contact üç sütun
- [x] Admin iskeleti — Artı Poz Admin.jsx ile aynı sayfa-gruplu sol menü düzeni
      (Ana Sayfa / Eserler / Sergiler / Site Ayarları), şu an mock state

## Kalanlar
- [ ] Gerçek fotoğraflar (hero + 4 eser görseli) — şu an placeholder
- [ ] Yeni bir Supabase projesi aç (Artı Poz'dan ayrı) → `works`, `exhibitions`,
      `site_settings` tabloları, sonra `src/lib/supabase.js`'e URL/anon key gir
- [ ] Admin'i mock state'ten Supabase'e bağla (CRUD + görsel yükleme)
- [ ] Admin login/yetkilendirme (Supabase Auth, admin rolü)
- [ ] Domain adı ve GitHub repo adı netleşince `vite.config.js` `base` ve
      deploy adımı Artı Poz'daki gibi ayarlanacak
- [ ] "VIEW ALL WORKS" ve "VIEW ALL EXHIBITIONS" için ayrı sayfa gerekip
      gerekmediğine karar ver (şu an tek sayfa + anchor link)

## Çalıştırma
```
npm install
npm run dev
```

## Deploy (Artı Poz ile aynı kalıp)
```
npm run deploy
```
