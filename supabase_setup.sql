-- Supabase SQL Editor'da çalıştır (Project → SQL Editor → New query → Run)
-- Yeniden çalıştırmak güvenli — tablo/policy zaten varsa hata vermeden atlar.
-- Bu, Artı Poz'daki "public role" RLS kalıbıyla aynı mantık:
-- herkes OKUYABİLİR (site public), sadece admin YAZABİLİR/DÜZENLEYEBİLİR.

-- 1) Eserler
create table if not exists works (
  id bigint generated always as identity primary key,
  title text not null default 'Untitled',
  year int,
  material text,
  dims text,
  image_url text,
  sort_order int default 0,
  created_at timestamptz default now()
);

alter table works enable row level security;

drop policy if exists "public can read works" on works;
create policy "public can read works"
  on works for select
  to anon, authenticated
  using (true);

drop policy if exists "authenticated can write works" on works;
create policy "authenticated can write works"
  on works for all
  to authenticated
  using (true)
  with check (true);

-- 2) Sergiler
create table if not exists exhibitions (
  id bigint generated always as identity primary key,
  year int not null,
  title text not null,
  location text,
  sort_order int default 0,
  created_at timestamptz default now()
);

alter table exhibitions enable row level security;

drop policy if exists "public can read exhibitions" on exhibitions;
create policy "public can read exhibitions"
  on exhibitions for select
  to anon, authenticated
  using (true);

drop policy if exists "authenticated can write exhibitions" on exhibitions;
create policy "authenticated can write exhibitions"
  on exhibitions for all
  to authenticated
  using (true)
  with check (true);

-- 3) Site ayarları (hakkında metni, iletişim bilgileri, hero görsel/başlık)
create table if not exists site_settings (
  key text primary key,
  value text
);

alter table site_settings enable row level security;

drop policy if exists "public can read site_settings" on site_settings;
create policy "public can read site_settings"
  on site_settings for select
  to anon, authenticated
  using (true);

drop policy if exists "authenticated can write site_settings" on site_settings;
create policy "authenticated can write site_settings"
  on site_settings for all
  to authenticated
  using (true)
  with check (true);

-- Başlangıç verisi (mock data'nın karşılığı — Admin'den sonra değiştirilebilir)
insert into site_settings (key, value) values
  ('about_text', 'I work with sculpture and ceramics, combining mineral textures with simple, archetypal forms. My practice explores the relationship between surface, volume and time.'),
  ('contact_email', 'info@halukkocoglu.com'),
  ('contact_instagram', '@halukkocoglu_studio'),
  ('contact_whatsapp', '+90 532 123 45 67'),
  ('contact_location', 'Izmir, Türkiye'),
  ('hero_title', 'Ritual Vessel (Detail)'),
  ('hero_year', '2024'),
  ('hero_material', 'Ceramic'),
  ('hero_dims', '58 × 30 × 28 cm'),
  ('hero_image_url', '')
on conflict (key) do nothing;
