import { cariProduk } from "./produk";
import { fotoKatalog } from "./varian";

export type FotoGaleri = {
  /** id produk di lib/produk.ts */
  id: string;
  /** Kode foto di public/galeri: [kode]-T.webp (transparan) dan [kode]-G1.webp (galeri) */
  kode: string;
  /** true kalau hanya ada foto gaya, tanpa foto transparan */
  tanpaPolos?: boolean;
  /** true kalau fotonya hanya dipakai di pop-up detail, tidak di galeri */
  hanyaDetail?: boolean;
  /** true kalau foto katalognya sama dengan foto transparan, supaya tidak tampil dua kali di pop-up */
  tanpaAsli?: boolean;
};

/** Galeri kategori Sanggul. Urutan di sini adalah urutan tampil. */
export const GALERI_SANGGUL: FotoGaleri[] = [
  { id: "openrose", kode: "MM-SGL-01" },
  { id: "jpt016", kode: "MM-SGL-10" },
  { id: "orchid", kode: "MM-SGL-02" },
  { id: "rejuna", kode: "MM-SGL-11" },
  { id: "jaringmawar", kode: "MM-SGL-38" },
  { id: "sandat5", kode: "MM-SGL-35" },
  { id: "kristal6", kode: "MM-SGL-49" },
  { id: "kantil", kode: "MM-SGL-05" },
  { id: "krisan", kode: "MM-SGL-13" },
  { id: "lily", kode: "MM-SGL-04" },
  { id: "jepun", kode: "MM-SGL-29" },
  { id: "jurai", kode: "MM-SGL-21" },
  { id: "mahkota", kode: "MM-SGL-47" },
  { id: "alpaka", kode: "MM-SGL-42" },
  { id: "sirkamemas", kode: "MM-SGL-18" },
  { id: "cck044", kode: "MM-SGL-07" },
  { id: "silver", kode: "MM-SGL-09" },
  { id: "jaringbunga", kode: "MM-SGL-33" },
  { id: "pucukemas", kode: "MM-SGL-28" },
  { id: "pucukrani", kode: "MM-SGL-45" },
  { id: "mawarkain", kode: "MM-SGL-12" },
  { id: "sandat", kode: "MM-SGL-14" },
  { id: "mawar3", kode: "MM-SGL-03" },
  { id: "semanggi8", kode: "MM-SGL-17" },
  { id: "sirkam", kode: "MM-SGL-08" },
  { id: "pitadasi", kode: "MM-SGL-15" },
  { id: "kepang", kode: "MM-SGL-06" },
  { id: "sanggulbali", kode: "MM-SGL-27" },
  { id: "tagel", kode: "MM-SGL-46" },
  { id: "cucukpita", kode: "MM-SGL-36" },
  { id: "keongjepit", kode: "MM-SGL-39" },
  { id: "hairbun", kode: "MM-SGL-22" },
  { id: "cempaka", kode: "MM-SGL-19", tanpaPolos: true },
  { id: "atisasak", kode: "MM-SGL-20", hanyaDetail: true },
  { id: "topimini", kode: "MM-SGL-23", hanyaDetail: true, tanpaAsli: true },
  { id: "keongkaret", kode: "MM-SGL-26", hanyaDetail: true },
  { id: "bebek", kode: "MM-SGL-30", hanyaDetail: true },
  { id: "giwangmutiara", kode: "MM-SGL-34", hanyaDetail: true },
  { id: "jedaijepun", kode: "MM-SGL-48", hanyaDetail: true },
  { id: "sabukmutiara", kode: "MM-SGL-44", hanyaDetail: true },
];

export const fotoPolos = (kode: string) => `/galeri/${kode}-T.webp`;
export const fotoGaya = (kode: string) => `/galeri/${kode}-G1.webp`;

/** Semua foto satu produk untuk pop-up detail. */
export function semuaFoto(id: string): string[] {
  const galeri = GALERI_SANGGUL.find((g) => g.id === id);
  const asli = fotoKatalog(cariProduk(id));
  if (!galeri) return [asli];
  return [fotoGaya(galeri.kode), ...(galeri.tanpaPolos ? [] : [fotoPolos(galeri.kode)]), ...(galeri.tanpaAsli ? [] : [asli])];
}
