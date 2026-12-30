"use client";

import { useSyncExternalStore } from "react";
import { DETAIL } from "./detail";
import { PRODUK, cariProduk, rupiah } from "./produk";
import { TOKO } from "./toko";

type Keranjang = { isi: Record<string, number>; catatan: string };

const KUNCI = "mm-keranjang";
const KOSONG: Keranjang = { isi: {}, catatan: "" };
const PEMISAH = "::";

/** Kunci keranjang: id produk, ditambah varian bila ada, misalnya "rejuna::Merah, Besar". */
export const kunciBarang = (id: string, varian?: string) => (varian ? `${id}${PEMISAH}${varian}` : id);

function masihAda(kunci: string) {
  const [id, varian] = kunci.split(PEMISAH);
  if (!PRODUK.some((p) => p.id === id)) return false;
  const pilihan = DETAIL[id].pilihan ?? [];
  const bagian = varian ? varian.split(", ") : [];
  return bagian.length === pilihan.length && bagian.every((b, i) => pilihan[i].isi.includes(b));
}

const pendengar = new Set<() => void>();
let data: Keranjang | null = null;

function baca(): Keranjang {
  if (data) return data;
  data = KOSONG;
  try {
    const simpanan = JSON.parse(localStorage.getItem(KUNCI) ?? "{}");
    const isi: Record<string, number> = {};
    for (const [kunci, nilai] of Object.entries(simpanan.isi ?? {})) {
      const jumlah = Math.floor(Number(nilai));
      if (jumlah > 0 && masihAda(kunci)) isi[kunci] = jumlah;
    }
    data = { isi, catatan: String(simpanan.catatan ?? "") };
  } catch {
    // Penyimpanan browser tidak tersedia: keranjang tetap jalan selama halaman terbuka.
  }
  return data;
}

function tulis(baru: Keranjang) {
  data = baru;
  try {
    localStorage.setItem(KUNCI, JSON.stringify(baru));
  } catch {}
  pendengar.forEach((beritahu) => beritahu());
}

function langganan(beritahu: () => void) {
  pendengar.add(beritahu);
  return () => {
    pendengar.delete(beritahu);
  };
}

export function ubahJumlah(kunci: string, selisih: number) {
  const { isi, catatan } = baca();
  const baru = { ...isi, [kunci]: (isi[kunci] ?? 0) + selisih };
  if (baru[kunci] < 1) delete baru[kunci];
  tulis({ isi: baru, catatan });
}

export const ubahCatatan = (catatan: string) => tulis({ ...baca(), catatan });

export function useKeranjang() {
  const { isi, catatan } = useSyncExternalStore(langganan, baca, () => KOSONG);
  const baris = Object.entries(isi).map(([kunci, jumlah]) => {
    const [id, varian] = kunci.split(PEMISAH);
    return { kunci, produk: cariProduk(id), varian, jumlah };
  });
  const jumlah = baris.reduce((n, b) => n + b.jumlah, 0);
  const total = baris.reduce((n, b) => n + b.jumlah * b.produk.harga, 0);
  const adaTanya = baris.some((b) => !b.produk.harga);
  const totalTampil = `Rp${total.toLocaleString("id-ID")}${adaTanya ? " + tanya harga" : ""}`;
  const pesan = [
    `Halo ${TOKO.nama}, saya mau pesan:`,
    ...baris.map((b) => `- ${b.produk.nama}${b.varian ? `, ${b.varian}` : ""} x${b.jumlah} (${rupiah(b.produk.harga)})`),
    `Perkiraan total: ${totalTampil}`,
    ...(catatan.trim() ? [`Catatan: ${catatan.trim()}`] : []),
    "Mohon info stok dan ongkirnya. Terima kasih.",
  ].join("\n");
  return {
    baris,
    catatan,
    jumlah,
    totalTampil,
    tautanWa: `https://wa.me/${TOKO.waPesanan}?text=${encodeURIComponent(pesan)}`,
  };
}
