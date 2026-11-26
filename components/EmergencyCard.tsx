/**
 * components/EmergencyCard.tsx
 *
 * Kartu respons darurat — ditampilkan saat Safety Engine mendeteksi
 * situasi berbahaya (kebakaran, rem blong, korsleting, dsb.).
 *
 * DESAIN:
 * - Merah mencolok — pengguna harus langsung sadar ini serius.
 * - Instruksi bernomor — prioritas urutan eksekusi jelas.
 * - Larangan terpisah — apa yang TIDAK boleh dilakukan.
 * - Tombol nomor darurat (jika ada) — satu klik aksi.
 * - TIDAK ada sparepart, harga, langkah DIY, atau tombol berbagi.
 * - Server Component (tidak butuh state/effect).
 */

import type { EmergencyResponsePayload } from "@/lib/safety";

interface EmergencyCardProps {
  data: EmergencyResponsePayload;
}

export function EmergencyCard({ data }: EmergencyCardProps) {
  return (
    <article
      role="alert"
      aria-label={`Situasi darurat: ${data.nama_darurat}`}
      className="w-full overflow-hidden border-2 border-bad bg-bad/5"
    >
      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <div className="bg-bad px-5 py-4">
        <div className="flex items-center gap-3">
          {/* Ikon peringatan */}
          <span className="text-2xl leading-none" aria-hidden="true">
            ⚠️
          </span>
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-widest text-bad-contrast/80">
              Situasi Darurat
            </p>
            <h2 className="text-lg font-bold leading-tight text-bad-contrast">
              {data.nama_darurat}
            </h2>
          </div>
        </div>

        {/* Motor yang terkena */}
        {data.motor && (
          <p className="mt-2 text-xs text-bad-contrast/70">
            Motor: <span className="font-semibold">{data.motor}</span>
          </p>
        )}
      </div>

      {/* ── Body ───────────────────────────────────────────────────────────── */}
      <div className="space-y-5 px-5 py-5">

        {/* Instruksi segera */}
        <section aria-labelledby="instruksi-heading">
          <h3
            id="instruksi-heading"
            className="mb-3 text-sm font-bold uppercase tracking-wider text-bad"
          >
            🚨 Lakukan Sekarang
          </h3>
          <ol className="space-y-2">
            {data.instruksi_segera.map((instruksi, i) => (
              <li key={i} className="flex gap-3 text-sm leading-relaxed text-ink">
                <span
                  className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-bad text-xs font-bold text-bad-contrast"
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                <span>{instruksi}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* Larangan diagnostik */}
        {data.larangan_diagnostik.length > 0 && (
          <section aria-labelledby="larangan-heading">
            <h3
              id="larangan-heading"
              className="mb-3 text-sm font-bold uppercase tracking-wider text-ink"
            >
              🚫 Jangan Dilakukan
            </h3>
            <ul className="space-y-1.5">
              {data.larangan_diagnostik.map((larangan, i) => (
                <li
                  key={i}
                  className="flex gap-2 text-sm leading-relaxed text-muted"
                >
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-bad" aria-hidden="true" />
                  <span>{larangan}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Status berkendara */}
        <div className="flex items-center gap-2 rounded border border-bad/30 bg-bad/10 px-4 py-2.5">
          <span className="text-base" aria-hidden="true">🛑</span>
          <p className="text-sm font-semibold text-bad">
            Motor TIDAK BOLEH dikendarai dalam kondisi ini.
          </p>
        </div>

        {/* Tombol nomor darurat */}
        {data.nomor_darurat && (
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <span className="text-sm font-medium text-ink">Hubungi:</span>
            <span className="inline-flex items-center gap-2 border border-bad/50 bg-bad/10 px-4 py-2 text-sm font-bold text-bad">
              📞 {data.nomor_darurat}
            </span>
          </div>
        )}

        {/* Disclaimer */}
        <p className="border-t border-line pt-4 text-xs leading-relaxed text-muted">
          <span className="font-semibold">Catatan:</span>{" "}
          {data.disclaimer}
        </p>
      </div>
    </article>
  );
}
