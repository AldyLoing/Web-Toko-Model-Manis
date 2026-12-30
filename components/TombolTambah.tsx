"use client";

import { useEffect, useRef, useState } from "react";
import { DETAIL } from "@/lib/detail";
import { ubahJumlah } from "@/lib/keranjang";
import { bukaDetail } from "@/lib/popup";

/** Menambah produk, lalu menandai "Ditambahkan" sebentar. */
export function useTambah() {
  const [baru, setBaru] = useState(false);
  const jeda = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(jeda.current), []);
  const tambah = (id: string) => {
    ubahJumlah(id, 1);
    setBaru(true);
    clearTimeout(jeda.current);
    jeda.current = setTimeout(() => setBaru(false), 1200);
  };
  return { baru, tambah };
}

type Props = { id: string; nama: string; className?: string };

/** Produk dengan pilihan warna atau model membuka pop-up dulu. */
export default function TombolTambah({ id, nama, className }: Props) {
  const { baru, tambah } = useTambah();
  const label = DETAIL[id].pilihan?.[0].label;
  if (label) {
    return (
      <button type="button" className={className} aria-label={`Pilih ${label} ${nama}`} onClick={() => bukaDetail(id)}>
        Pilih {label.split(" ")[0]}
      </button>
    );
  }
  return (
    <button type="button" className={className} aria-label={`Tambah ${nama} ke keranjang`} onClick={() => tambah(id)}>
      {baru ? "Ditambahkan" : "Tambah"}
    </button>
  );
}
