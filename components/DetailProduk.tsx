"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { DETAIL } from "@/lib/detail";
import { semuaFoto } from "@/lib/galeri";
import { kunciBarang } from "@/lib/keranjang";
import { tutupDetail, useDetailAktif } from "@/lib/popup";
import { cariProduk, rupiah } from "@/lib/produk";
import { fotoVarian } from "@/lib/varian";
import { useTambah } from "./TombolTambah";

export default function DetailProduk() {
  const id = useDetailAktif();
  return id ? <Jendela key={id} id={id} /> : null;
}

function Jendela({ id }: { id: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const produk = cariProduk(id);
  const detail = DETAIL[id];
  const pilihan = detail.pilihan ?? [];
  const [terpilih, setTerpilih] = useState<(string | undefined)[]>([]);
  const foto = semuaFoto(id);
  const [tampil, setTampil] = useState(foto[0]);
  const { baru, tambah } = useTambah();
  const belum = pilihan.find((_, i) => !terpilih[i]);

  useEffect(() => {
    const jendela = dialog.current;
    if (jendela && !jendela.open) jendela.showModal();
  }, []);

  const tutup = () => dialog.current?.close();
  const pilih = (kelompok: number, nilai: string) => {
    setTerpilih(pilihan.map((_, k) => (k === kelompok ? nilai : terpilih[k])));
    const gambar = fotoVarian(id, nilai);
    if (gambar) setTampil(gambar);
  };

  return (
    <dialog className="dtl" ref={dialog} aria-labelledby="judul-detail" onClose={tutupDetail} onClick={(e) => e.target === dialog.current && tutup()}>
      <div className="gb">
        <Image key={tampil} src={tampil} alt={produk.nama} width={900} height={900} sizes="(max-width: 700px) 100vw, 480px" loading="eager" />
        {foto.length > 1 && (
          <div className="pilih" role="group" aria-label="Foto lain">
            {foto.map((f, i) => (
              <button type="button" key={f} aria-pressed={f === tampil} aria-label={`Foto ${i + 1} dari ${foto.length}`} onClick={() => setTampil(f)}>
                <Image src={f} alt="" width={120} height={120} sizes="58px" />
              </button>
            ))}
          </div>
        )}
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
        {pilihan.map(({ label, isi }, i) => (
          <fieldset key={label}>
            <legend>Pilih {label}</legend>
            <div className="chips">
              {isi.map((v) => {
                const gambar = fotoVarian(id, v);
                return (
                  <button type="button" key={v} className={gambar && "vr"} aria-pressed={v === terpilih[i]} onClick={() => pilih(i, v)}>
                    {gambar && <Image src={gambar} alt="" width={96} height={96} sizes="48px" />}
                    {v}
                  </button>
                );
              })}
            </div>
          </fieldset>
        ))}
        {detail.catatan && <p className="ct">{detail.catatan}</p>}
        <button type="button" className="btn" disabled={!!belum} onClick={() => tambah(kunciBarang(id, terpilih.join(", ")))}>
          {baru ? "Ditambahkan" : belum ? `Pilih ${belum.label} dulu` : "Masukkan keranjang"}
        </button>
        <a className="tk" href={detail.tokopedia} target="_blank" rel="noopener noreferrer">Lihat di Tokopedia</a>
      </div>
    </dialog>
  );
}
