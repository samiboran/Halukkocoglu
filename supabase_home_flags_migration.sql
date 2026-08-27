-- Supabase SQL Editor'da çalıştır (Project → SQL Editor → New query → Run)
-- Yeniden çalıştırmak güvenli.
-- works'e Ana Sayfa'da kullanılacak iki bayrak ekler:
--   is_featured — Hero'daki "LATEST WORK" başlık/malzeme/ölçü metnini bu
--                 eserden çeker (tek eser true olmalı, admin bunu garanti eder)
--   is_selected — "SELECTED WORKS" bölümünde gösterilir (önerilen: 4 eser)

alter table works add column if not exists is_featured boolean not null default false;
alter table works add column if not exists is_selected boolean not null default false;
