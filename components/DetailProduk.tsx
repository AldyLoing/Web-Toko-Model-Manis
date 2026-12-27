"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { DETAIL } from "@/lib/detail";
import { kunciBarang } from "@/lib/keranjang";
import { tutupDetail, useDetailAktif } from "@/lib/popup";
import { cariProduk, rupiah } from "@/lib/produk";
import { useTambah } from "./TombolTambah";

export default function DetailProduk() {
  const id = useDetailAktif();
  return id ? <Jendela key={id} id={id} /> : null;
}

function Jendela({ id }: { id: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const produk = cariProduk(id);
  const detail = DETAIL[id];
  const [varian, setVarian] = useState<string>();
  const { baru, tambah } = useTambah();
  const perluPilih = !!detail.varian && !varian;

  useEffect(() => {
    const jendela = dialog.current;
    if (jendela && !jendela.open) jendela.showModal();
  }, []);

  const tutup = () => dialog.current?.close();

  return (
    <dialog className="dtl" ref={dialog} aria-labelledby="judul-detail" onClose={tutupDetail} onClick={(e) => e.target === dialog.current && tutup()}>
      <div className="gb">
        <Image src={`/produk/${id}.jpg`} alt={produk.nama} width={900} height={900} sizes="(max-width: 700px) 100vw, 480px" loading="eager" />
      </div>
      <div className="is">
        <div className="ats">
          <h2 id="judul-detail">{produk.nama}</h2>
          <button type="button" className="x" aria-label="Tutup" onClick={tutup}>×</button>
        </div>
        <p className="hg">{produk.harga ? `Mulai ${rupiah(produk.harga)}` : "Tanya harga lewat WhatsApp"}</p>
        <p>{detail.ringkas}</p>
        <dl>
          {detail.spek.map(([nama, isi]) => (
            <div key={nama} style={{ display: "contents" }}>
              <dt>{nama}</dt>
              <dd>{isi}</dd>
            </div>
          ))}
        </dl>
        {detail.varian && (
          <fieldset>
            <legend>Pilih {detail.labelVarian}</legend>
            <div className="chips">
              {detail.varian.map((v) => (
                <button type="button" key={v} aria-pressed={v === varian} onClick={() => setVarian(v)}>{v}</button>
              ))}
            </div>
          </fieldset>
        )}
        {detail.catatan && <p className="ct">{detail.catatan}</p>}
        <button type="button" className="btn" disabled={perluPilih} onClick={() => tambah(kunciBarang(id, varian))}>
          {baru ? "Ditambahkan" : perluPilih ? `Pilih ${detail.labelVarian} dulu` : "Masukkan keranjang"}
        </button>
        <a className="tk" href={detail.tokopedia} target="_blank" rel="noopener noreferrer">Lihat di Tokopedia</a>
      </div>
    </dialog>
  );
}
