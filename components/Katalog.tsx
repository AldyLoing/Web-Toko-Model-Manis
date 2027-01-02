"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { pilihKategori, useKategori, type PilihanKategori } from "@/lib/kategori";
import { KATEGORI, PRODUK, rupiah } from "@/lib/produk";
import { TOKO } from "@/lib/toko";
import BukaDetail from "./BukaDetail";
import FotoProduk from "./FotoProduk";
import { LabelWa } from "./HargaWa";
import TombolTambah from "./TombolTambah";

/** Banyaknya produk per tahap di HP. Di laptop semua langsung tampil. */
const TAHAP = 12;
const PILIHAN: PilihanKategori[] = ["Semua", ...KATEGORI];

export default function Katalog() {
  const [cari, setCari] = useState("");
  const [lihat, setLihat] = useState({ saringan: "", banyak: TAHAP });
  const grid = useRef<HTMLDivElement>(null);
  const kategori = useKategori();
  const kata = cari.trim().toLowerCase();
  const hasil = PRODUK.filter(
    (p) => (kategori === "Semua" || p.kategori === kategori) && `${p.nama} ${p.kategori}`.toLowerCase().includes(kata),
  );
  const saringan = `${kategori} ${kata}`;
  const banyak = lihat.saringan === saringan ? lihat.banyak : TAHAP;

  const ganti = (k: PilihanKategori) => {
    const terlewat = grid.current && grid.current.getBoundingClientRect().top < 0;
    flushSync(() => pilihKategori(k));
    if (terlewat) grid.current?.scrollIntoView({ behavior: "instant" });
  };

  return (
    <section className="band" id="katalog">
      <div className="in">
        <h2>Katalog</h2>
        <div className="tools">
          <input type="search" placeholder="Cari: wig, mawar, bando" aria-label="Cari produk" value={cari} onChange={(e) => setCari(e.target.value)} />
          <div className="chips">
            {PILIHAN.map((k) => (
              <button type="button" key={k} aria-pressed={k === kategori} onClick={() => ganti(k)}>{k}</button>
            ))}
          </div>
        </div>
        <div className="grid" ref={grid}>
          {hasil.map((p, i) => (
            <article className={i < banyak ? "p" : "p lb"} key={p.id}>
              <BukaDetail id={p.id} nama={p.nama}>
                <FotoProduk produk={p} sizes="(max-width: 520px) 50vw, 300px" />
              </BukaDetail>
              <h3>{p.nama}</h3>
              <span>{rupiah(p.harga)}</span>
              <LabelWa />
              <TombolTambah id={p.id} nama={p.nama} />
            </article>
          ))}
        </div>
        {hasil.length > banyak && (
          <button type="button" className="btn alt lg" onClick={() => setLihat({ saringan, banyak: banyak + TAHAP })}>
            Tampilkan {Math.min(TAHAP, hasil.length - banyak)} lagi
          </button>
        )}
        {hasil.length === 0 && <p>Belum ada yang cocok. Coba kata lain, atau tanyakan lewat WhatsApp.</p>}
        <p className="note">
          Harga yang tertulis adalah harga normal di toko online, belum termasuk promo, per akhir Desember 2026. Pesan lewat WhatsApp untuk mendapat harga spesial dari toko. Produk lain ada di{" "}
          <a href={TOKO.tokopedia}>Tokopedia</a> dan <a href={TOKO.shopee}>Shopee</a>.
        </p>
      </div>
    </section>
  );
}
