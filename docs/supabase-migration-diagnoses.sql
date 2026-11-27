-- ============================================================
-- Garage 77 — Supabase Migration
-- Tabel: diagnoses
--
-- Jalankan sekali di Supabase SQL Editor:
--   https://supabase.com/dashboard/project/<your-project>/sql
-- ============================================================

-- Buat tabel jika belum ada
create table if not exists diagnoses (
  id          bigserial primary key,
  motor       text        not null,
  keluhan     text        not null,
  hasil       jsonb       not null,              -- ringkasan & detail diagnosa
  sparepart   jsonb       not null default '[]'::jsonb, -- daftar rekomendasi sparepart + biaya jasa
  harga       jsonb,                             -- estimasi total harga { min, max }
  severity    text,                              -- tingkat keparahan (ringan, sedang, berat)
  created_at  timestamptz not null default now()
);

-- Index untuk pengurutan riwayat terbaru
create index if not exists idx_diagnoses_created_at
  on diagnoses (created_at desc);

-- Index untuk filter berdasarkan motor
create index if not exists idx_diagnoses_motor
  on diagnoses (motor);

-- Row Level Security — service_role key sudah bypass RLS,
-- tapi nyalakan RLS agar anon key tidak bisa baca/tulis langsung.
alter table diagnoses enable row level security;

-- Tidak ada policy publik — hanya service_role key yang bisa akses.
