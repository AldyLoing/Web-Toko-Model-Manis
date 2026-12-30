"use client";

import { useRef } from "react";
import { ubahCatatan, ubahJumlah, useKeranjang } from "@/lib/keranjang";
import { rupiah } from "@/lib/produk";
import { fotoVarian } from "@/lib/varian";
import FotoProduk from "./FotoProduk";

export default function Keranjang() {
  const dialog = useRef<HTMLDialogElement>(null);
  const { baris, catatan, jumlah, totalTampil, tautanWa } = useKeranjang();
  const tutup = () => dialog.current?.close();

  return (
    <>
      <button type="button" className="btn" onClick={() => dialog.current?.showModal()}>
        Keranjang ({jumlah})
      </button>
      <dialog className="laci" ref={dialog} aria-labelledby="judul-keranjang" onClick={(e) => e.target === dialog.current && tutup()}>
        <div className="c">
          <header>
            <h2 id="judul-keranjang">Keranjang</h2>
            <button type="button" className="x" aria-label="Tutup" onClick={tutup}>×</button>
          </header>
          <div id="items">
            {baris.length === 0 && <p>Keranjang masih kosong. Pilih dulu yang kamu suka di katalog.</p>}
            {baris.map(({ kunci, produk, varian, jumlah }) => (
              <div className="it" key={kunci}>
                <FotoProduk produk={produk} sizes="68px" src={varian && fotoVarian(produk.id, varian.split(", ")[0])} />
                <div>
                  <b>{produk.nama}</b>
                  {varian && <span className="var">{varian}</span>}
                  <br />
                  {rupiah(produk.harga)}
                  <div className="q">
                    <button type="button" aria-label={`Kurangi ${produk.nama}`} onClick={() => ubahJumlah(kunci, -1)}>−</button>
                    {jumlah}
                    <button type="button" aria-label={`Tambah ${produk.nama}`} onClick={() => ubahJumlah(kunci, 1)}>+</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <label htmlFor="catatan">Catatan warna, ukuran, atau alamat</label>
          <textarea id="catatan" value={catatan} onChange={(e) => ubahCatatan(e.target.value)} />
          <div className="tot">
            <span>Perkiraan total</span>
            <span>{totalTampil}</span>
          </div>
          {jumlah > 0 ? (
            <a className="btn" href={tautanWa} target="_blank" rel="noopener noreferrer">Pesan lewat WhatsApp</a>
          ) : (
            <button type="button" className="btn" disabled>Pesan lewat WhatsApp</button>
          )}
        </div>
      </dialog>
    </>
  );
}
