"use client";

import { useEffect, useRef } from "react";
import { ubahCatatan, ubahJumlah, useKeranjang } from "@/lib/keranjang";
import { bukaKeranjang, tutupKeranjang, useKeranjangTerbuka } from "@/lib/popup";
import { rupiah } from "@/lib/produk";
import { TOKO } from "@/lib/toko";
import { fotoVarian } from "@/lib/varian";
import FotoProduk from "./FotoProduk";

export default function Keranjang() {
  const dialog = useRef<HTMLDialogElement>(null);
  const { baris, catatan, jumlah, totalTampil, tautanWa } = useKeranjang();
  const terbuka = useKeranjangTerbuka();
  const tutup = () => dialog.current?.close();

  useEffect(() => {
    if (terbuka) dialog.current?.showModal();
    else dialog.current?.close();
  }, [terbuka]);

  return (
    <>
      <button type="button" className="btn" onClick={bukaKeranjang}>
        Keranjang ({jumlah})
      </button>
      <dialog className="laci" ref={dialog} aria-labelledby="judul-keranjang" onClose={() => !dialog.current?.open && tutupKeranjang()} onClick={(e) => e.target === dialog.current && tutup()}>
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
            <span>Total harga online</span>
            <span>{totalTampil}</span>
          </div>
          <p className="kw">Kirim pesananmu, nanti kami balas dengan harga spesial dari toko.</p>
          <p className="kr">
            Bayar setelah pesanan dikonfirmasi, hanya ke <b>{TOKO.rekening.bank} {TOKO.rekening.nomor}</b> a.n. {TOKO.rekening.atasNama}.
          </p>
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
