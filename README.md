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
- [x] Admin — Artı Poz Admin.jsx ile aynı sayfa-gruplu sol menü düzeni
      (Ana Sayfa / Eserler / Sergiler / Site Ayarları), CRUD Supabase'e bağlı
- [x] Admin login/yetkilendirme (Supabase Auth) — `/admin` oturum olmadan
      `/login`'e yönlendirir
- [x] Home + Admin, Supabase env boşken otomatik mock veriye düşüyor
      (Supabase bağlanınca kod değişikliği gerekmeden gerçek veriye geçer)

## Kalanlar
- [ ] Gerçek fotoğraflar (hero + 4 eser görseli) — şu an placeholder
- [ ] Görsel yükleme (Supabase Storage) — admin şu an sadece görsel URL'i alıyor
- [ ] Domain adı ve GitHub repo adı netleşince `vite.config.js` `base` ve
      deploy adımı Artı Poz'daki gibi ayarlanacak
- [ ] "VIEW ALL WORKS" ve "VIEW ALL EXHIBITIONS" için ayrı sayfa gerekip
      gerekmediğine karar ver (şu an tek sayfa + anchor link)

## Supabase kurulumu

Şema `supabase_setup.sql` içinde (Supabase → SQL Editor'da bir kere çalıştır):
`works` (id bigint identity, title, year, material, dims, image_url,
sort_order), `exhibitions` (id bigint identity, year, title, location,
sort_order), `site_settings` (key/value satırlar — about_text, contact_*,
hero_*). Üçünde de RLS açık: herkes okuyabilir, sadece `authenticated`
yazabilir.

`.env` dosyasına (`.env.example`'ı kopyalayıp) URL/anon key'i gir. Admin
girişi için Supabase Auth'ta bir kullanıcı oluştur (email + şifre) —
`/admin` oturum yoksa `/login`'e yönlendirir.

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
