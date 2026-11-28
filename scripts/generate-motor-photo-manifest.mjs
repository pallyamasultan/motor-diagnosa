/**
 * Pindai public/motor/<brand>/<model>.png lalu tulis daftar foto yang tersedia
 * ke lib/motor-photo-manifest.ts.
 *
 * Jalankan otomatis lewat `predev` / `prebuild`, atau manual:
 *   node scripts/generate-motor-photo-manifest.mjs
 */
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const motorDir = path.join(root, "public", "motor");
const outFile = path.join(root, "lib", "motor-photo-manifest.ts");

const keys = [];

if (fs.existsSync(motorDir)) {
  for (const entry of fs.readdirSync(motorDir, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name === "types") continue;

    const brandDir = path.join(motorDir, entry.name);
    for (const file of fs.readdirSync(brandDir)) {
      if (path.extname(file).toLowerCase() !== ".png") continue;
      const modelId = path.basename(file, ".png");
      keys.push(`${entry.name}/${modelId}`);
    }
  }
}

keys.sort();

const content = `// AUTO-GENERATED oleh scripts/generate-motor-photo-manifest.mjs
// Jangan edit manual. Tambahkan foto ke public/motor/<brand>/<model>.png,
// lalu jalankan ulang \`npm run dev\` atau \`npm run build\`.

/** Kunci "<brandId>/<modelId>" untuk foto motor yang benar-benar tersedia. */
export const MOTOR_PHOTO_KEYS = new Set<string>([
${keys.map((key) => `  ${JSON.stringify(key)},`).join("\n")}
]);
`;

fs.writeFileSync(outFile, content, "utf8");
console.log(`[motor-photo-manifest] ${keys.length} foto terdeteksi.`);
