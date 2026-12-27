"use client";

import { useRef } from "react";
import { GANTUNGAN, cariProduk, rupiah, type Produk } from "@/lib/produk";
import { bukaDetail } from "@/lib/popup";
import FotoProduk from "./FotoProduk";

function Gantungan({ produk }: { produk: Produk }) {
  return (
    <button type="button" className="h" aria-label={`Lihat detail ${produk.nama}`} onClick={() => bukaDetail(produk.id)}>
      <FotoProduk produk={produk} sizes="250px" />
      <span>{produk.nama}</span>
      <small>{rupiah(produk.harga)}, lihat detail</small>
    </button>
  );
}

export default function RelGantungan() {
  const rel = useRef<HTMLDivElement>(null);
  const geser = (arah: 1 | -1) => rel.current?.scrollBy({ left: arah * rel.current.clientWidth * 0.7, behavior: "smooth" });

  return (
    <section className="band rail">
      <div className="in">
        <div className="head">
          <h2>Bros dan anting yang siap dibawa pulang</h2>
          <div className="ar">
            <button type="button" aria-label="Sebelumnya" onClick={() => geser(-1)}>←</button>
            <button type="button" aria-label="Berikutnya" onClick={() => geser(1)}>→</button>
          </div>
        </div>
        <div className="bar" />
        <div
          className="hang"
          ref={rel}
          role="group"
          tabIndex={0}
          aria-label="Bros dan anting"
          onKeyDown={(e) => {
            if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
            e.preventDefault();
            geser(e.key === "ArrowRight" ? 1 : -1);
          }}
        >
          {GANTUNGAN.map((id) => <Gantungan key={id} produk={cariProduk(id)} />)}
        </div>
      </div>
    </section>
  );
}
