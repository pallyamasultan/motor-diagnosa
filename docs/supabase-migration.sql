-- ============================================================
-- Garage 77 — Supabase Migration
-- Tabel: price_snapshots
--
-- Jalankan sekali di Supabase SQL Editor:
--   https://supabase.com/dashboard/project/<your-project>/sql
-- ============================================================

-- Buat tabel jika belum ada
create table if not exists price_snapshots (
  id          bigserial primary key,
  part_key    text        not null unique,   -- "<part_lower>_<motor_lower>"
  motor       text        not null,
  part_name   text        not null,
  harga_min   integer,                       -- null = tidak ditemukan
  harga_max   integer,
  sumber_url  text,
  tanggal     text        not null,          -- tanggal lokal id-ID
  expires_at  timestamptz not null,          -- kapan cache kedaluwarsa
  created_at  timestamptz not null default now()
);

-- Index untuk lookup cepat berdasarkan part_key
create index if not exists idx_price_snapshots_part_key
  on price_snapshots (part_key);

-- Index untuk cleanup cache kedaluwarsa
create index if not exists idx_price_snapshots_expires
  on price_snapshots (expires_at);

-- Row Level Security — service_role key sudah bypass RLS,
-- tapi nyalakan RLS agar anon key tidak bisa baca/tulis langsung.
alter table price_snapshots enable row level security;

-- Tidak ada policy publik — hanya service_role key yang bisa akses.

-- (Opsional) Hapus baris kedaluwarsa secara otomatis setiap hari
-- Aktifkan Supabase pg_cron extension dulu di dashboard jika ingin pakai ini.
-- select cron.schedule(
--   'cleanup-expired-prices',
--   '0 3 * * *',   -- jam 03:00 UTC setiap hari
--   $$delete from price_snapshots where expires_at < now()$$
-- );
