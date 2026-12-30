"use client";

import { useSyncExternalStore } from "react";
import { bukaLapisan, tutupLapisan } from "./lapisan";

function buatLapisan<T>(kosong: T) {
  let aktif = kosong;
  let lapisan: ReturnType<typeof bukaLapisan> | null = null;
  const pendengar = new Set<() => void>();
  const atur = (nilai: T) => {
    aktif = nilai;
    pendengar.forEach((beritahu) => beritahu());
  };
  return {
    buka(nilai: T) {
      if (aktif === kosong) lapisan = bukaLapisan(() => atur(kosong));
      atur(nilai);
    },
    tutup: () => tutupLapisan(lapisan),
    langganan(beritahu: () => void) {
      pendengar.add(beritahu);
      return () => {
        pendengar.delete(beritahu);
      };
    },
    baca: () => aktif,
    awal: () => kosong,
  };
}

const detail = buatLapisan<string | null>(null);
export const bukaDetail = (id: string) => detail.buka(id);
export const tutupDetail = () => detail.tutup();
export const useDetailAktif = () => useSyncExternalStore(detail.langganan, detail.baca, detail.awal);

const keranjang = buatLapisan(false);
export const bukaKeranjang = () => keranjang.buka(true);
export const tutupKeranjang = () => keranjang.tutup();
export const useKeranjangTerbuka = () => useSyncExternalStore(keranjang.langganan, keranjang.baca, keranjang.awal);
