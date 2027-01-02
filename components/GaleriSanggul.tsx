"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { GALERI_SANGGUL, fotoGaya, fotoPolos, type FotoGaleri } from "@/lib/galeri";
import { bukaDetail } from "@/lib/popup";
import { cariProduk, rupiah } from "@/lib/produk";
import { LabelWa } from "./HargaWa";

const TAMPIL = GALERI_SANGGUL.filter((foto) => !foto.hanyaDetail);

function Melayang({ foto }: { foto: FotoGaleri }) {
  const [gaya, setGaya] = useState(false);
  const produk = cariProduk(foto.id);
  return (
    <article className={gaya ? "mg on" : "mg"}>
      <button type="button" className="ms" aria-label={`Lihat detail ${produk.nama}`} onClick={() => bukaDetail(foto.id)}>
        <span className="tr">
          <Image src={fotoPolos(foto.kode)} alt="" width={960} height={1200} sizes="290px" />
          <Image src={fotoGaya(foto.kode)} alt="" width={1120} height={1400} sizes="290px" />
        </span>
      </button>
      <h3>{produk.nama}</h3>
      <span>{produk.harga ? `Mulai ${rupiah(produk.harga)}` : "Tanya harga"}</span>
      <LabelWa />
      <button type="button" className="ln" aria-pressed={gaya} onClick={() => setGaya(!gaya)}>
        {gaya ? "Lihat produknya" : "Lihat gayanya"}
      </button>
    </article>
  );
}

export default function GaleriSanggul() {
  const deret = useRef<HTMLDivElement>(null);
  const geser = (arah: 1 | -1) => deret.current?.scrollBy({ left: arah * deret.current.clientWidth * 0.75, behavior: "smooth" });

  return (
    <section className="band sg" id="sanggul">
      <div className="in">
        <div className="head">
          <div>
            <h2>Koleksi aksesoris sanggul</h2>
            <p>Mawar, anggrek, dan kantil emas untuk kebaya, pesta, wisuda, dan upacara.</p>
          </div>
          <div className="ar">
            <button type="button" aria-label="Produk sebelumnya" onClick={() => geser(-1)}>←</button>
            <button type="button" aria-label="Produk berikutnya" onClick={() => geser(1)}>→</button>
          </div>
        </div>
        <div className="lay" ref={deret} role="group" aria-label="Koleksi aksesoris sanggul">
          {TAMPIL.filter((foto) => !foto.tanpaPolos).map((foto) => <Melayang key={foto.kode} foto={foto} />)}
        </div>
      </div>
      <div className="strip" role="group" aria-label="Galeri foto sanggul" tabIndex={0}>
        {TAMPIL.map(({ id, kode }) => (
          <button type="button" key={kode} aria-label={`Lihat detail ${cariProduk(id).nama}`} onClick={() => bukaDetail(id)}>
            <Image src={fotoGaya(kode)} alt="" width={1120} height={1400} sizes="(max-width: 740px) 280px, 480px" />
            <span>{cariProduk(id).nama}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
