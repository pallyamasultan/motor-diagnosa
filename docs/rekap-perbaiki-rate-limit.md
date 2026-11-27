# Rekap: Perbaikan Rate Limiting (Issue #44)

**Tanggal:** 27 November 2026  
**Status:** SELESAI

---

## 1. File yang Diubah

| File | Status | Keterangan |
|---|---|---|
| `app/api/chat/route.ts` | Dimodifikasi | Mengganti ekstraksi IP tidak aman (`x-forwarded-for`) dengan header tepercaya server dan memindahkan pengecekan batas ke awal request sebelum AI dipanggil. |

---

## 2. Ringkasan Perubahan

### A. Pencegahan Pemalsuan IP (Anti-Spoofing)
- **Sebelumnya:** Menggunakan `req.headers.get("x-forwarded-for") || "127.0.0.1"`. Header ini dikontrol penuh oleh client dan dapat dipalsukan kapan saja untuk membypass batasan.
- **Perbaikan:** Menambahkan fungsi `getClientIp(req)` yang hanya mempercayai header infrastruktur edge/reverse proxy yang di-overwrite oleh server (`cf-connecting-ip`, `x-vercel-forwarded-for`, `x-real-ip`). Header `x-forwarded-for` yang dikirim client diabaikan untuk mencegah bypass via header palsu.

### B. Proteksi Panggilan Model AI & Web Search
- **Sebelumnya:** Rate limit hanya dicek setelah Gemini selesai menghasilkan output (dan hanya jika jenisnya `"hasil"`), sehingga giliran `"tanya"` tidak memotong kuota dan biaya inferensi Gemini tetap terpakai meski request akhirnya ditolak.
- **Perbaikan:** Pengecekan `isRateLimited(ip)` dijalankan tepat setelah `checkEmergency` (Safety Engine) dan sebelum inisiasi Gemini (`generateText`) serta pencarian harga Tavily (`getPartPrices`). Jika batas 8x/jam terlampaui, handler langsung mengembalikan respon `429 Too Many Requests` tanpa memanggil AI / external API.

---

## 3. Hasil Build & Pengujian

- **TypeScript Compilation:**
  ```bash
  npx tsc --noEmit
  # Hasil: EXIT 0 (0 error)
  ```
- **Safety Engine Test Suite:**
  ```bash
  npx tsx --test safety.test.ts
  # Hasil: 99/99 tes lulus (14 suite, 0 gagal)
  ```
- **Pengujian Manual Rate Limit:**
  1. Mengirim 8 request berturut-turut dari IP yang sama: Request 1–8 diterima (HTTP 200).
  2. Request ke-9 dari IP yang sama: Ditolak dengan HTTP 429 (`"Batas penggunaan tercapai (maksimal 8 konsultasi per jam). Silakan coba lagi nanti."`).
  3. Request ke-10 dengan header palsu `X-Forwarded-For: 198.51.100.45`: Tetap ditolak dengan HTTP 429 karena header palsu diabaikan.
  4. Request dengan IP berbeda melalui header tepercaya edge (`cf-connecting-ip: 203.0.113.99`): Berhasil diproses (memiliki kuota tersendiri).

---

## 4. Pending / Catatan Manual

- Penyimpanan kuota rate limit saat ini menggunakan in-memory `Map` lokal per instance (`ponytail:` upgrade path ke Upstash Redis jika di masa depan dibutuhkan sinkronisasi lintas region multi-instance serverless).
- Tidak ada variabel environment atau kredensial rahasia yang diubah.
