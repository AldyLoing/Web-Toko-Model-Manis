"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { fotoGaya } from "@/lib/galeri";
import { bukaDetail } from "@/lib/popup";
import { cariProduk, rupiah } from "@/lib/produk";

/** Foto besar di bagian awal, tampil bergantian. Kode foto ada di public/galeri. */
const SOROTAN = [
  { id: "krisan", kode: "MM-SGL-13", alt: "Sanggul dengan deretan bunga krisan emas" },
  { id: "rejuna", kode: "MM-SGL-11", alt: "Sanggul dengan bunga pucuk rejuna merah muda" },
  { id: "cck044", kode: "MM-SGL-07", alt: "Sanggul dengan cucuk ranting emas dan mutiara" },
  { id: "mawarkain", kode: "MM-SGL-12", alt: "Sanggul dengan bunga mawar merah" },
  { id: "cempaka", kode: "MM-SGL-19", alt: "Sanggul dengan cucuk cempaka emas" },
];
const LAMA_TAMPIL = 5000;

export default function FotoUtama() {
  const [aktif, setAktif] = useState(0);
  const [berhenti, setBerhenti] = useState(false);
  const [ditunjuk, setDitunjuk] = useState(false);
  // Foto lain baru dimuat setelah foto pertama, supaya halaman cepat terbuka.
  const [muatSemua, setMuatSemua] = useState(false);
  const produk = cariProduk(SOROTAN[aktif].id);

  useEffect(() => {
    const jeda = setTimeout(() => setMuatSemua(true), 1200);
    return () => clearTimeout(jeda);
  }, []);

  useEffect(() => {
    if (berhenti || ditunjuk || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const jeda = setTimeout(() => setAktif((aktif + 1) % SOROTAN.length), LAMA_TAMPIL);
    return () => clearTimeout(jeda);
  }, [aktif, berhenti, ditunjuk]);

  return (
    <div
      className="ft"
      onPointerEnter={(e) => e.pointerType === "mouse" && setDitunjuk(true)}
      onPointerLeave={() => setDitunjuk(false)}
    >
      {SOROTAN.map(({ kode, alt }, i) =>
        i === 0 || muatSemua ? (
          <Image
            key={kode}
            className={i === aktif ? "on" : undefined}
            src={fotoGaya(kode)}
            alt={alt}
            aria-hidden={i !== aktif}
            width={1120}
            height={1400}
            sizes="(max-width: 760px) 90vw, 55vw"
            loading="eager"
            fetchPriority={i === 0 ? "high" : "low"}
          />
        ) : null,
      )}
      <div className="pg" role="group" aria-label="Pilih foto">
        {SOROTAN.map(({ id, kode }, i) => (
          <button type="button" key={kode} className="t" aria-label={`Foto ${i + 1}: ${cariProduk(id).nama}`} aria-pressed={i === aktif} onClick={() => setAktif(i)} />
        ))}
        <button type="button" aria-label={berhenti ? "Putar pergantian foto" : "Hentikan pergantian foto"} onClick={() => setBerhenti(!berhenti)}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
            {berhenti ? <path d="M2 0l10 6-10 6z" /> : <path d="M1 0h3.5v12H1zM7.5 0H11v12H7.5z" />}
          </svg>
        </button>
      </div>
      <button type="button" className="tg" onClick={() => bukaDetail(produk.id)}>
        <b>{produk.nama}</b>
        <span>Mulai {rupiah(produk.harga)}</span>
      </button>
    </div>
  );
}
