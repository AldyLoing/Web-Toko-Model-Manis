import "server-only";
import { readdirSync } from "node:fs";
import path from "node:path";

/** Mencari foto transparan di public/kategori: wig-T.webp atau wig-T.png dipakai untuk kategori "wig". Kalau ada dua-duanya, PNG yang menang. */
export function fotoPolosKategori(): Record<string, string> {
  const hasil: Record<string, string> = {};
  for (const berkas of readdirSync(path.join(process.cwd(), "public", "kategori")).sort().reverse()) {
    const cocok = berkas.match(/^(.+)-T\.(webp|png)$/);
    if (cocok) hasil[cocok[1]] = `/kategori/${berkas}`;
  }
  return hasil;
}
