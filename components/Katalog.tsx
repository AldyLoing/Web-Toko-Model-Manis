"use client";

import { useState } from "react";
import { pilihKategori, useKategori, type PilihanKategori } from "@/lib/kategori";
import { KATEGORI, PRODUK, rupiah } from "@/lib/produk";
import { TOKO } from "@/lib/toko";
import BukaDetail from "./BukaDetail";
import FotoProduk from "./FotoProduk";
import TombolTambah from "./TombolTambah";

const PILIHAN: PilihanKategori[] = ["Semua", ...KATEGORI];

export default function Katalog() {
  const [cari, setCari] = useState("");
  const kategori = useKategori();
  const kata = cari.trim().toLowerCase();
  const hasil = PRODUK.filter(
    (p) => (kategori === "Semua" || p.kategori === kategori) && `${p.nama} ${p.kategori}`.toLowerCase().includes(kata),
  );

  return (
    <section className="band" id="katalog">
      <div className="in">
        <h2>Katalog</h2>
        <div className="tools">
          <input type="search" placeholder="Cari: wig, mawar, bando" aria-label="Cari produk" value={cari} onChange={(e) => setCari(e.target.value)} />
          <div className="chips">
            {PILIHAN.map((k) => (
              <button type="button" key={k} aria-pressed={k === kategori} onClick={() => pilihKategori(k)}>{k}</button>
            ))}
          </div>
        </div>
        <div className="grid">
          {hasil.map((p) => (
            <article className="p" key={p.id}>
              <BukaDetail id={p.id} nama={p.nama}>
                <FotoProduk produk={p} sizes="(max-width: 520px) 50vw, 300px" />
              </BukaDetail>
              <h3>{p.nama}</h3>
              <span>{rupiah(p.harga)}</span>
              <TombolTambah id={p.id} nama={p.nama} />
            </article>
          ))}
        </div>
        {hasil.length === 0 && <p>Belum ada yang cocok. Coba kata lain, atau tanyakan lewat WhatsApp.</p>}
        <p className="note">
          Harga normal mulai dari, belum termasuk promo Tokopedia, per akhir Desember 2026. Harga dan stok akhir dikonfirmasi lewat WhatsApp. Produk lain ada di{" "}
          <a href={TOKO.tokopedia}>Tokopedia</a> dan <a href={TOKO.shopee}>Shopee</a>.
        </p>
      </div>
    </section>
  );
}
