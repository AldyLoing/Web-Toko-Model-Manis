"use client";

import Image from "next/image";
import { pilihKategori } from "@/lib/kategori";
import { PRODUK, rupiah, type Kategori } from "@/lib/produk";
import { TOKO } from "@/lib/toko";
import FotoUtama from "./FotoUtama";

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
          <FotoUtama />
        </div>
        <nav className="kats" aria-label="Kategori produk">
          {PINTU.map(({ kategori, nama, foto }) => (
            <a key={kategori} className={foto} href="#katalog" onClick={() => pilihKategori(kategori)}>
              <b>{nama}</b>
              <span>Mulai {mulaiDari(kategori)}</span>
              <i className={polos[foto] && "ps"}>
                <Image src={polos[foto] ?? `/kategori/${foto}.webp`} alt="" width={720} height={600} sizes="(max-width: 760px) 60vw, 240px" loading="eager" />
              </i>
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
