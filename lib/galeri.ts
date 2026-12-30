export type FotoGaleri = {
  /** id produk di lib/produk.ts */
  id: string;
  /** Kode foto di public/galeri: [kode]-T.webp (transparan) dan [kode]-G1.webp (galeri) */
  kode: string;
  /** true kalau hanya ada foto gaya, tanpa foto transparan */
  tanpaPolos?: boolean;
};

/** Galeri kategori Sanggul. Urutan di sini adalah urutan tampil. */
export const GALERI_SANGGUL: FotoGaleri[] = [
  { id: "openrose", kode: "MM-SGL-01" },
  { id: "jpt016", kode: "MM-SGL-10" },
  { id: "orchid", kode: "MM-SGL-02" },
  { id: "rejuna", kode: "MM-SGL-11" },
  { id: "kantil", kode: "MM-SGL-05" },
  { id: "krisan", kode: "MM-SGL-13" },
  { id: "lily", kode: "MM-SGL-04" },
  { id: "sirkamemas", kode: "MM-SGL-18" },
  { id: "cck044", kode: "MM-SGL-07" },
  { id: "silver", kode: "MM-SGL-09" },
  { id: "mawarkain", kode: "MM-SGL-12" },
  { id: "sandat", kode: "MM-SGL-14" },
  { id: "mawar3", kode: "MM-SGL-03" },
  { id: "semanggi8", kode: "MM-SGL-17" },
  { id: "sirkam", kode: "MM-SGL-08" },
  { id: "pitadasi", kode: "MM-SGL-15" },
  { id: "kepang", kode: "MM-SGL-06" },
  { id: "cempaka", kode: "MM-SGL-19", tanpaPolos: true },
];

export const fotoPolos = (kode: string) => `/galeri/${kode}-T.webp`;
export const fotoGaya = (kode: string) => `/galeri/${kode}-G1.webp`;

/** Semua foto satu produk untuk pop-up detail. */
export function semuaFoto(id: string): string[] {
  const galeri = GALERI_SANGGUL.find((g) => g.id === id);
  const asli = `/produk/${id}.jpg`;
  if (!galeri) return [asli];
  return [fotoGaya(galeri.kode), ...(galeri.tanpaPolos ? [] : [fotoPolos(galeri.kode)]), asli];
}
