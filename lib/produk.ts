export type Kategori = "Wig" | "Sanggul" | "Rambut" | "Bros" | "Perhiasan";

export type Produk = {
  /** Nama file foto di public/produk tanpa .jpg */
  id: string;
  nama: string;
  /** Harga normal, bukan harga promo. 0 tampil sebagai "Tanya harga" */
  harga: number;
  kategori: Kategori;
  /** Pakai foto varian ini di katalog, bukan public/produk. Namanya ada di lib/foto-varian.json */
  fotoDari?: string;
};

export type Detail = {
  ringkas: string;
  /** Baris spesifikasi: [nama, isi] */
  spek: [string, string][];
  /** Pilihan pembeli, misalnya warna lalu ukuran */
  pilihan?: { label: string; isi: string[] }[];
  catatan?: string;
  tokopedia: string;
};

export const KATEGORI: Kategori[] = ["Wig", "Sanggul", "Rambut", "Bros", "Perhiasan"];

export const PRODUK: Produk[] = [
  { id: "wig053", nama: "Wig Mono Lace WIG053", harga: 545000, kategori: "Wig" },
  { id: "brs085", nama: "Bros Etnik Mutiara 7 cm BRS084/085", harga: 22000, kategori: "Bros" },
  { id: "openrose", nama: "Semanggi Open Rose", harga: 47000, kategori: "Sanggul" },
  { id: "jps240", nama: "Jepit Bunga Tulle JPS240", harga: 35000, kategori: "Rambut" },
  { id: "atx244", nama: "Anting Gantung Xuping Zircon", harga: 65000, kategori: "Perhiasan" },
  { id: "orchid", nama: "Semanggi Orchid", harga: 46000, kategori: "Sanggul" },
  { id: "bdo086", nama: "Bando Mutiara BDO086", harga: 10000, kategori: "Rambut" },
  { id: "wig060", nama: "Wig Panjang Belah Tengah WIG060", harga: 365000, kategori: "Wig" },
  { id: "kupu", nama: "Bros Kupu-Kupu Rantai Mutiara Olio", harga: 20000, kategori: "Bros" },
  { id: "kantil", nama: "Cucuk Bunga Kantil Gold", harga: 110000, kategori: "Sanggul" },
  { id: "ats144", nama: "Anting Butterfly Crystal ATS144", harga: 38500, kategori: "Perhiasan" },
  { id: "krr045", nama: "Scrunchie Beludru KRR045", harga: 15000, kategori: "Rambut" },
  { id: "mawar3", nama: "Semanggi Tiga Mawar", harga: 35000, kategori: "Sanggul" },
  { id: "lily", nama: "Cucuk Bunga Lily Jumbo 14 cm", harga: 26000, kategori: "Sanggul" },
  { id: "tulip", nama: "Jepit Tulip Yon Dalmi JPS244", harga: 16000, kategori: "Rambut" },
  { id: "wig061", nama: "Wig Panjang Belahan Bebas WIG061", harga: 350000, kategori: "Wig" },
  { id: "kepang", nama: "Jepit Sanggul Kepang JPS227", harga: 70000, kategori: "Sanggul" },
  { id: "clover", nama: "Gelang Serut Clover", harga: 59500, kategori: "Perhiasan" },
  { id: "brs101", nama: "Bros Pin Rantai Olio BRS101", harga: 20000, kategori: "Bros" },
  { id: "jps234", nama: "Jepit Pita Marble Yon Dalmi JPS234", harga: 37500, kategori: "Rambut" },
  { id: "drop", nama: "Anting Xuping Drop Crystal", harga: 68500, kategori: "Perhiasan" },
  { id: "cck044", nama: "Cucuk Sanggul White Pearl", harga: 38000, kategori: "Sanggul" },
  { id: "sirkam", nama: "Sirkam Mutiara Gold", harga: 42500, kategori: "Sanggul" },
  { id: "sisir", nama: "Sisir Cermin Kelinci", harga: 42000, kategori: "Rambut" },
  { id: "silver", nama: "Cucuk Sanggul Silver 9 cm", harga: 35000, kategori: "Sanggul" },
  { id: "gws113", nama: "Giwang Kupu-Kupu GWS113/114", harga: 37500, kategori: "Perhiasan" },
  { id: "brs099", nama: "Bros Pita Crystal BRS099", harga: 16500, kategori: "Bros" },
  { id: "bear", nama: "Giwang Anak Baby Bear GWS077", harga: 30000, kategori: "Perhiasan" },
  { id: "jpt016", nama: "Jepit Hairnet Krisan Gold JPT016", harga: 30000, kategori: "Sanggul" },
  { id: "rejuna", nama: "Bunga Pucuk Rejuna Beludru", harga: 14000, kategori: "Sanggul" },
  { id: "mawarkain", nama: "Cucuk Mawar Kain BNG070/071", harga: 5500, kategori: "Sanggul" },
  { id: "krisan", nama: "Semanggi Krisan Gliter Gold", harga: 40000, kategori: "Sanggul" },
  { id: "sandat", nama: "Cucuk Sandat Doble Gold", harga: 20000, kategori: "Sanggul" },
  { id: "pitadasi", nama: "Jepit Pita Hairnet Dasi", harga: 19500, kategori: "Sanggul" },
  { id: "ramonna", nama: "Hairnet Sanggul Ramonna", harga: 45000, kategori: "Sanggul" },
  { id: "semanggi8", nama: "Semanggi Sanggul 8 Kreasi", harga: 55000, kategori: "Sanggul" },
  { id: "sirkamemas", nama: "Sirkam Semanggi Variasi Emas", harga: 55000, kategori: "Sanggul" },
  { id: "cempaka", nama: "Cucuk Bunga Cempaka Emas", harga: 94500, kategori: "Sanggul" },
  { id: "jaringmawar", nama: "Jepit Hairnet Mawar", harga: 23500, kategori: "Sanggul" },
  { id: "jaringbunga", nama: "Jepit Hairnet Tiga Bunga", harga: 32500, kategori: "Sanggul" },
  { id: "jepun", nama: "Jepit Bunga Jepun Bali", harga: 3000, kategori: "Sanggul" },
  { id: "sandat5", nama: "Cucuk Sandat Kembang 5 BNG004", harga: 122000, kategori: "Sanggul" },
  { id: "pucukemas", nama: "Cucuk Bunga Pucuk Emas Permata", harga: 41250, kategori: "Sanggul" },
  { id: "jurai", nama: "Cucuk Sanggul Jurai Mutiara", harga: 35000, kategori: "Sanggul" },
  { id: "gonjer", nama: "Cucuk Gonjer Mutiara Kristal", harga: 50000, kategori: "Sanggul" },
  { id: "cucukpita", nama: "Cucuk Sanggul Pita dan Jurai Permata", harga: 28000, kategori: "Sanggul" },
  { id: "pucukplastik", nama: "Bunga Sanggul Pucuk Emas BNG060", harga: 11500, kategori: "Sanggul" },
  { id: "sanggulbali", nama: "Sanggul Bali", harga: 50000, kategori: "Sanggul" },
  { id: "keongjepit", nama: "Jepit Keong Sanggul Cepol", harga: 40000, kategori: "Sanggul" },
  { id: "keongkaret", nama: "Sanggul Keong Karet Besar", harga: 36000, kategori: "Sanggul" },
  { id: "hairbun", nama: "Hairbun Donat", harga: 8000, kategori: "Sanggul" },
  { id: "atisasak", nama: "Ati Sasak Lentur", harga: 15000, kategori: "Sanggul" },
  { id: "topimini", nama: "Jepit Topi Mini Mutiara", harga: 15000, kategori: "Rambut" },
  { id: "bebek", nama: "Jepit Bebek Hitam Polos", harga: 5000, kategori: "Rambut" },
  { id: "giwangmutiara", nama: "Giwang Mutiara Xuping", harga: 0, kategori: "Perhiasan" },
  { id: "mahkota", nama: "Mahkota Silver Rhinestone", harga: 36000, kategori: "Sanggul" },
  { id: "kristal6", nama: "Cucuk Kristal Pengantin Isi 6", harga: 46500, kategori: "Sanggul" },
  { id: "alpaka", nama: "Cucuk Sanggul Alpaka Jurai Mutiara", harga: 86000, kategori: "Sanggul" },
  { id: "sirkamkristal", nama: "Sirkam Bunga Kristal", harga: 39500, kategori: "Sanggul", fotoDari: "SKM045" },
  { id: "semanggi086", nama: "Semanggi Bunga Emas BNG086", harga: 50000, kategori: "Sanggul", fotoDari: "BNG086" },
  { id: "pucukrani", nama: "Bunga Pucuk Rani", harga: 31000, kategori: "Sanggul" },
  { id: "tagel", nama: "Sanggul Tagel Sirkam", harga: 42000, kategori: "Sanggul" },
  { id: "sangguljawa", nama: "Sanggul Jawa TK", harga: 50000, kategori: "Sanggul", fotoDari: "Sanggul Jawa TK" },
  { id: "jedaijepun", nama: "Jedai Bunga Jepun JPS161", harga: 6900, kategori: "Rambut" },
  { id: "sabukmutiara", nama: "Sabuk Mutiara Elastis SBK025", harga: 23000, kategori: "Perhiasan" },
];

/** Rel gantungan bros dan anting */
export const GANTUNGAN = ["atx244", "brs101", "gws113", "kupu", "ats144", "brs099", "drop", "brs085", "bear"];


export function cariProduk(id: string): Produk {
  const produk = PRODUK.find((p) => p.id === id);
  if (!produk) throw new Error(`Produk "${id}" tidak ada di lib/produk.ts`);
  return produk;
}

export const rupiah = (harga: number) => (harga ? `Rp${harga.toLocaleString("id-ID")}` : "Tanya harga");
