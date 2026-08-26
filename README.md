# Haluk Koçoğlu — Sculpture · Ceramics

Babana ait heykel/seramik portföy sitesi. Stack ve düzen [[Artı Poz]] projesindeki
(samiboran/artipozstudio) kalıp izlenerek kuruldu: React + Vite (plain JS),
react-router-dom, inline style + `src/lib/theme.js` token dosyası, Supabase
(sonradan bağlanacak), GitHub Pages + `gh-pages` ile deploy.

## Yapılanlar
- [x] Proje iskeleti (Vite + React + react-router-dom)
- [x] `src/lib/theme.js` — ekran görüntüsündeki renk/font token'ları
- [x] Navbar — logo, WORKS/ABOUT/EXHIBITIONS, "Paylaş" pill buton, mobilde sarıyor
- [x] Hero — tam genişlik koyu fotoğraf + "LATEST WORK" başlığı
- [x] Works — ALL WORKS/AVAILABLE/SOLD filtre sekmeleri, categories.sort_order'a
      göre kategori → alt kategori gruplu galeri, her kartta SOLD/AVAILABLE etiketi
      (ayrı bir "tüm eserler" sayfasına gerek kalmadı — ana sayfa zaten hepsini gösteriyor)
- [x] Footer — About / Exhibitions / Contact üç sütun
- [x] Admin — Artı Poz Admin.jsx ile aynı sayfa-gruplu sol menü düzeni
      (Ana Sayfa / Eserler / Kategoriler / Sergiler / Site Ayarları), CRUD Supabase'e bağlı
- [x] Admin login/yetkilendirme (Supabase Auth) — `/admin` oturum olmadan
      `/login`'e yönlendirir
- [x] Görsel yükleme — sürükle-bırak/tıkla-seç, `uploadToStorage` ile
      `site-images` bucket'ına yükleyip public URL alıyor (Artı Poz kalıbı)
- [x] Home + Admin, Supabase env boşken otomatik mock veriye düşüyor
      (Supabase bağlanınca kod değişikliği gerekmeden gerçek veriye geçer);
      categories tablosu migration'ı henüz çalıştırılmadıysa ayrı bir
      try/catch'te hatayı yutuyor, works/exhibitions/site_settings'i etkilemiyor
- [x] GitHub Pages deploy: repo `samiboran/Halukkocoglu`, `vite.config.js`
      `base` ve router `basename` `/Halukkocoglu/`, `postbuild` ile
      `404.html` (SPA route'ları GH Pages'te doğrudan linkle de açılsın diye)
- [x] Favicon — domain kökünde başka bir projenin favicon'una düşmesin diye
      inline SVG "HK" monogramı

## Kalanlar
- [ ] Gerçek fotoğraflar (hero + eser görselleri) — şu an placeholder
- [ ] Mevcut eserlere gerçek category/subcategory/status ata (Admin → Eserler)
- [ ] Özel domain bağlanırsa `vite.config.js`/`main.jsx`'teki
      `/Halukkocoglu/` base'i `/` olarak geri alınmalı

## Supabase kurulumu

Şema iki dosyada: `supabase_setup.sql` (`works`, `exhibitions`,
`site_settings`) ve `supabase_categories_migration.sql` (`works`a
status/category/subcategory/category_sort kolonları + `categories`
tablosu). Supabase → SQL Editor'da ikisini de bir kere çalıştır. Hepsinde
RLS açık: herkes okuyabilir, sadece `authenticated` yazabilir.

`.env` dosyasına (`.env.example`'ı kopyalayıp) URL/anon key'i gir. Admin
girişi için Supabase Auth'ta bir kullanıcı oluştur (email + şifre) —
`/admin` oturum yoksa `/login`'e yönlendirir. Görsel yükleme için Storage'da
`site-images` adında public bir bucket gerekir.

## Çalıştırma
```
npm install
cp .env.example .env   # Supabase URL/anon key gir
npm run dev
```

## Deploy (Artı Poz ile aynı kalıp)
```
npm run deploy
```
