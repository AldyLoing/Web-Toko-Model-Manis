"use client";

import Image from "next/image";
import { fotoGaya } from "@/lib/galeri";
import { pilihKategori } from "@/lib/kategori";
import { bukaDetail } from "@/lib/popup";
import { PRODUK, cariProduk, rupiah, type Kategori } from "@/lib/produk";
import { TOKO } from "@/lib/toko";

/** Produk pada foto utama. Kodenya ada di lib/galeri.ts */
const UTAMA = { id: "krisan", kode: "MM-SGL-13" };

const PINTU: { kategori: Kategori; nama: string; foto: string }[] = [
  { kategori: "Sanggul", nama: "Aksesoris sanggul", foto: "sanggul" },
  { kategori: "Wig", nama: "Wig", foto: "wig" },
  { kategori: "Bros", nama: "Bros", foto: "bros" },
  { kategori: "Perhiasan", nama: "Perhiasan", foto: "perhiasan" },
  { kategori: "Rambut", nama: "Jepit dan bando", foto: "rambut" },
];

function mulaiDari(kategori: Kategori) {
  const harga = PRODUK.filter((p) => p.kategori === kategori && p.harga).map((p) => p.harga);
  return rupiah(Math.min(...harga));
}

type Props = {
  /** Foto transparan per kategori, misalnya { wig: "/kategori/wig-T.webp" } */
  polos: Record<string, string>;
};

export default function Pembuka({ polos }: Props) {
  const utama = cariProduk(UTAMA.id);
  return (
    <section className="hero">
      <div className="in">
        <div className="buka">
          <div className="kt">
            <h1>Tampil manis, dari sanggul sampai bros</h1>
            <p>Aksesoris sanggul, wig, bros, perhiasan, dan jepit rambut di Jl. Wahidin, Denpasar. Pesan lewat WhatsApp atau mampir langsung.</p>
            <div className="tb">
              <a className="btn" href="#katalog" onClick={() => pilihKategori("Semua")}>Lihat katalog</a>
              <a className="btn alt" href="#lokasi">Lokasi toko</a>
            </div>
            <a className="nl" href={TOKO.ulasan} target="_blank" rel="noopener noreferrer">Nilai 4,9 dari 297 penilaian di Tokopedia</a>
          </div>
          <div className="ft">
            <Image src={fotoGaya(UTAMA.kode)} alt="Perempuan berkebaya dengan deretan bunga krisan emas di sanggulnya" width={1120} height={1400} sizes="(max-width: 760px) 90vw, 55vw" loading="eager" fetchPriority="high" />
            <button type="button" className="tg" onClick={() => bukaDetail(UTAMA.id)}>
              <b>{utama.nama}</b>
              <span>Mulai {rupiah(utama.harga)}</span>
            </button>
          </div>
        </div>
        <nav className="kats" aria-label="Kategori produk">
          {PINTU.map(({ kategori, nama, foto }) => (
            <a key={kategori} href="#katalog" onClick={() => pilihKategori(kategori)}>
              <i className={polos[foto] && "ps"}>
                <Image src={polos[foto] ?? `/kategori/${foto}.webp`} alt="" width={480} height={400} sizes="(max-width: 760px) 50vw, 240px" loading="eager" />
              </i>
              <b>{nama}</b>
              <span>Mulai {mulaiDari(kategori)}</span>
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
