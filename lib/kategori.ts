"use client";

import { useSyncExternalStore } from "react";
import type { Kategori } from "./produk";

export type PilihanKategori = Kategori | "Semua";

let aktif: PilihanKategori = "Semua";
const pendengar = new Set<() => void>();

/** Kategori yang tampil di katalog. Bisa diganti dari bagian mana pun di halaman. */
export function pilihKategori(kategori: PilihanKategori) {
  aktif = kategori;
  pendengar.forEach((beritahu) => beritahu());
}

export const useKategori = () =>
  useSyncExternalStore(
    (beritahu) => {
      pendengar.add(beritahu);
      return () => {
        pendengar.delete(beritahu);
      };
    },
    () => aktif,
    (): PilihanKategori => "Semua",
  );
