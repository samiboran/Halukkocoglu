-- Supabase SQL Editor'da çalıştır (Project → SQL Editor → New query → Run)
-- Yeniden çalıştırmak güvenli — kolon/tablo/policy zaten varsa hata vermeden atlar.
-- works'e durum + kategori kolonları, ve kategori/alt kategori sırasını
-- tutan ayrı bir categories tablosu ekler.

-- 1) works: status / category / subcategory / category_sort
alter table works add column if not exists status text not null default 'available';
alter table works add column if not exists category text;
alter table works add column if not exists subcategory text;
alter table works add column if not exists category_sort int not null default 0;

alter table works drop constraint if exists works_status_check;
alter table works add constraint works_status_check check (status in ('available', 'sold'));

-- 2) categories: kategori + alt kategorilerin görünüm sırası.
-- Alt kategoriler parent'ta üst kategorinin adını taşır (ör. 'Vessels');
-- üst kategorilerde parent null'dır.
create table if not exists categories (
  id bigint generated always as identity primary key
);

-- Tablo daha önce eksik/farklı bir şemayla oluşmuş olabilir — eksik
-- kolonları tek tek tamamlıyoruz (create table if not exists var olan
-- tabloya kolon eklemez).
alter table categories add column if not exists name text;
alter table categories add column if not exists parent text;
alter table categories add column if not exists sort_order int not null default 0;

do $$
begin
  if not exists (
    select 1
    from information_schema.table_constraints tc
    join information_schema.constraint_column_usage ccu
      on tc.constraint_name = ccu.constraint_name
    where tc.table_name = 'categories'
      and tc.constraint_type = 'UNIQUE'
      and ccu.column_name = 'name'
  ) then
    alter table categories add constraint categories_name_key unique (name);
  end if;
end $$;

alter table categories enable row level security;

drop policy if exists "public can read categories" on categories;
create policy "public can read categories"
  on categories for select
  to anon, authenticated
  using (true);

drop policy if exists "authenticated can write categories" on categories;
create policy "authenticated can write categories"
  on categories for all
  to authenticated
  using (true)
  with check (true);

-- Başlangıç verisi (Vessels/Bowls & Plates alt kategorili, diğerleri düz)
insert into categories (name, parent, sort_order) values
  ('Vessels', null, 1),
  ('Ancient-Inspired Sculptural Vessels', 'Vessels', 1),
  ('Animal-Headed Vessels', 'Vessels', 2),
  ('Abstract Vessels', 'Vessels', 3),
  ('Bowls & Plates', null, 2),
  ('Organic Bowls', 'Bowls & Plates', 1),
  ('Works in Color', 'Bowls & Plates', 2),
  ('Lamps', null, 3),
  ('Heads & Busts', null, 4),
  ('Coffee Drippers', null, 5)
on conflict (name) do nothing;
