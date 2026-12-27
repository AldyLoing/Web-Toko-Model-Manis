"use client";

import Image from "next/image";
import { useState } from "react";
import { ETALASE, ETALASE_AWAL, cariProduk, rupiah } from "@/lib/produk";
import { bukaDetail } from "@/lib/popup";
import TombolTambah from "./TombolTambah";

export default function Etalase() {
  const [aktif, setAktif] = useState(ETALASE_AWAL);
  const produk = cariProduk(aktif);

  return (
    <section className="hero">
      <div className="in">
        <div className="top">
          <h1>Aksesori manis untuk sanggul, kebaya, dan hari biasa</h1>
          <p>Toko wig dan aksesori di Jl. Wahidin, Denpasar. Pilih di sini, pesan lewat WhatsApp, atau mampir langsung.</p>
        </div>
        <div className="shelf" role="group" aria-label="Etalase produk pilihan">
          {ETALASE.map((id) => (
            <button
              type="button"
              key={id}
              className="n"
              aria-label={cariProduk(id).nama}
              aria-pressed={id === aktif}
              onClick={() => (id === aktif ? bukaDetail(id) : setAktif(id))}
              onPointerEnter={(e) => e.pointerType === "mouse" && setAktif(id)}
            >
              <Image src={`/produk/${id}-b.jpg`} alt="" fill sizes="(max-width: 600px) 50vw, 360px" loading="eager" />
            </button>
          ))}
        </div>
        <div className="cap" aria-live="polite">
          <b>{produk.nama}</b>
          <span>Mulai {rupiah(produk.harga)}</span>
          <TombolTambah key={produk.id} id={produk.id} nama={produk.nama} className="btn" />
          <button type="button" className="btn alt" onClick={() => bukaDetail(produk.id)}>Lihat detail</button>
        </div>
      </div>
    </section>
  );
}
