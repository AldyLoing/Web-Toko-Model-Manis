// Mengunduh foto tiap varian dari toko Tokopedia ke public/varian.
// Jalankan: node alat/unduh-foto-varian.mjs   (foto yang sudah ada dilewati)
import { access, mkdir, readFile, writeFile } from "node:fs/promises";

const daftar = JSON.parse(await readFile(new URL("../lib/foto-varian.json", import.meta.url), "utf8"));
const folder = new URL("../public/varian/", import.meta.url);
await mkdir(folder, { recursive: true });

// Harus sama dengan fotoVarian di lib/varian.ts
const siput = (teks) => teks.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const antrean = Object.entries(daftar).flatMap(([id, varian]) =>
  Object.entries(varian).map(([nama, sumber]) => ({ nama: `${id}-${siput(nama)}.webp`, sumber })),
);
const total = antrean.length;
const gagal = [];
let baru = 0;

async function unduh({ nama, sumber }) {
  const tujuan = new URL(nama, folder);
  if (await access(tujuan).then(() => true, () => false)) return;
  for (let coba = 1; ; coba++) {
    try {
      const jawaban = await fetch(`https://images.tokopedia.net/img/cache/900/${sumber}.webp`, { signal: AbortSignal.timeout(20_000) });
      if (!jawaban.ok || !jawaban.headers.get("content-type")?.startsWith("image/")) throw new Error(`jawaban ${jawaban.status}`);
      await writeFile(tujuan, Buffer.from(await jawaban.arrayBuffer()));
      baru++;
      return;
    } catch (galat) {
      if (coba === 3) return void gagal.push(`${nama} (${galat.message})`);
      await new Promise((lanjut) => setTimeout(lanjut, 1000 * coba));
    }
  }
}

await Promise.all(
  Array.from({ length: 4 }, async () => {
    for (let foto; (foto = antrean.shift()); ) await unduh(foto);
  }),
);

console.log(`${total - gagal.length} dari ${total} foto varian siap (${baru} baru diunduh).`);
if (gagal.length) {
  console.error(`Gagal: ${gagal.join(", ")}\nJalankan perintah ini sekali lagi.`);
  process.exit(1);
}
