import Image from "next/image";
import { SANGGUL_PILIHAN, cariProduk, rupiah } from "@/lib/produk";
import BukaDetail from "./BukaDetail";
import FotoProduk from "./FotoProduk";
import TombolTambah from "./TombolTambah";

export default function BungaSanggul() {
  return (
    <section className="band sg" id="sanggul">
      <div className="in">
        <Image className="ph" src="/produk/mawar3.jpg" alt="Sanggul dengan hiasan tiga mawar merah" width={600} height={600} sizes="(max-width: 760px) 90vw, 520px" />
        <div>
          <h2>Bunga sanggul buatan tangan</h2>
          <p>Mawar, anggrek, dan kantil emas untuk kebaya, pesta, wisuda, dan upacara. Bagian dari koleksi handmade Model Manis.</p>
          {SANGGUL_PILIHAN.map(cariProduk).map((produk) => (
            <div className="row" key={produk.id}>
              <BukaDetail id={produk.id} nama={produk.nama}>
                <FotoProduk produk={produk} sizes="76px" />
              </BukaDetail>
              <div>
                <b>{produk.nama}</b>
                <br />
                {rupiah(produk.harga)}
              </div>
              <TombolTambah id={produk.id} nama={produk.nama} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
