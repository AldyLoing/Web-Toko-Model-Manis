export type Kategori = "Wig" | "Sanggul" | "Rambut" | "Bros" | "Perhiasan";

export type Produk = {
  /** Nama file foto di public/produk tanpa .jpg */
  id: string;
  nama: string;
  /** 0 tampil sebagai "Tanya harga" */
  harga: number;
  kategori: Kategori;
};

export type Detail = {
  ringkas: string;
  /** Baris spesifikasi: [nama, isi] */
  spek: [string, string][];
  labelVarian?: string;
  varian?: string[];
  catatan?: string;
  tokopedia: string;
};

export const KATEGORI: Kategori[] = ["Wig", "Sanggul", "Rambut", "Bros", "Perhiasan"];

export const PRODUK: Produk[] = [
  { id: "wig053", nama: "Wig Mono Lace WIG053", harga: 520000, kategori: "Wig" },
  { id: "brs085", nama: "Bros Etnik Mutiara 7 cm BRS084/085", harga: 22000, kategori: "Bros" },
  { id: "openrose", nama: "Semanggi Open Rose", harga: 22000, kategori: "Sanggul" },
  { id: "jps240", nama: "Jepit Bunga Tulle JPS240", harga: 10000, kategori: "Rambut" },
  { id: "atx244", nama: "Anting Gantung Xuping Zircon", harga: 44000, kategori: "Perhiasan" },
  { id: "orchid", nama: "Semanggi Orchid", harga: 21000, kategori: "Sanggul" },
  { id: "bdo086", nama: "Bando Mutiara BDO086", harga: 10000, kategori: "Rambut" },
  { id: "wig060", nama: "Wig Panjang Belah Tengah WIG060", harga: 340000, kategori: "Wig" },
  { id: "kupu", nama: "Bros Kupu-Kupu Rantai Mutiara Olio", harga: 20000, kategori: "Bros" },
  { id: "kantil", nama: "Cucuk Bunga Kantil Gold", harga: 85000, kategori: "Sanggul" },
  { id: "ats144", nama: "Anting Butterfly Crystal ATS144", harga: 13500, kategori: "Perhiasan" },
  { id: "krr045", nama: "Scrunchie Beludru KRR045", harga: 15000, kategori: "Rambut" },
  { id: "mawar3", nama: "Semanggi Tiga Mawar", harga: 10000, kategori: "Sanggul" },
  { id: "lily", nama: "Cucuk Bunga Lily Jumbo 14 cm", harga: 0, kategori: "Sanggul" },
  { id: "tulip", nama: "Jepit Tulip Yon Dalmi JPS244", harga: 16000, kategori: "Rambut" },
  { id: "wig061", nama: "Wig Panjang Belahan Bebas WIG061", harga: 325000, kategori: "Wig" },
  { id: "kepang", nama: "Jepit Sanggul Kepang JPS227", harga: 45000, kategori: "Sanggul" },
  { id: "clover", nama: "Gelang Serut Clover", harga: 34500, kategori: "Perhiasan" },
  { id: "brs101", nama: "Bros Pin Rantai Olio BRS101", harga: 20000, kategori: "Bros" },
  { id: "jps234", nama: "Jepit Pita Marble Yon Dalmi JPS234", harga: 12500, kategori: "Rambut" },
  { id: "drop", nama: "Anting Xuping Drop Crystal", harga: 43500, kategori: "Perhiasan" },
  { id: "cck044", nama: "Cucuk Sanggul White Pearl", harga: 13000, kategori: "Sanggul" },
  { id: "sirkam", nama: "Sirkam Mutiara Gold", harga: 17500, kategori: "Sanggul" },
  { id: "sisir", nama: "Sisir Cermin Kelinci", harga: 17000, kategori: "Rambut" },
  { id: "silver", nama: "Cucuk Sanggul Silver 9 cm", harga: 10000, kategori: "Sanggul" },
  { id: "gws113", nama: "Giwang Kupu-Kupu GWS113/114", harga: 13500, kategori: "Perhiasan" },
  { id: "brs099", nama: "Bros Pita Crystal BRS099", harga: 16500, kategori: "Bros" },
  { id: "bear", nama: "Giwang Anak Baby Bear GWS077", harga: 5000, kategori: "Perhiasan" },
];

/** Etalase depan. Tiap produk butuh foto tambahan berakhiran -b.jpg */
export const ETALASE = ["kupu", "bdo086", "brs085", "jps240", "ats144"];
export const ETALASE_AWAL = "brs085";

/** Rel gantungan bros dan anting */
export const GANTUNGAN = ["atx244", "brs101", "gws113", "kupu", "ats144", "brs099", "drop", "brs085", "bear"];

/** Bagian bunga sanggul buatan tangan */
export const SANGGUL_PILIHAN = ["openrose", "orchid", "kantil"];

export function cariProduk(id: string): Produk {
  const produk = PRODUK.find((p) => p.id === id);
  if (!produk) throw new Error(`Produk "${id}" tidak ada di lib/produk.ts`);
  return produk;
}

export const rupiah = (harga: number) => (harga ? `Rp${harga.toLocaleString("id-ID")}` : "Tanya harga");
