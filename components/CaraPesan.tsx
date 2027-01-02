import { TOKO } from "@/lib/toko";
import Rekening from "./Rekening";

export default function CaraPesan() {
  return (
    <section className="band ord" id="pesan">
      <div className="in">
        <div>
          <h2>Cara pesan</h2>
          <ol>
            <li><b>Pilih produk</b>Masukkan ke keranjang, tulis warna atau ukuran di catatan.</li>
            <li><b>Kirim lewat WhatsApp</b>Daftar pesanan sudah tertulis, tinggal kirim. Kamu dapat harga spesial dari toko.</li>
            <li><b>Konfirmasi dan bayar</b>Kami kabari harga, stok, dan ongkir, lalu pesanan dikirim atau diambil di toko.</li>
          </ol>
          <Rekening />
        </div>
        <div className="r">
          <div className="big">4,9</div>
          <p>dari 5, menurut 297 penilaian pembeli di Tokopedia dan TikTok Shop. 97% merasa puas, dengan sekitar 12 ribu produk terjual.</p>
          <a className="btn alt" href={TOKO.ulasan}>Baca ulasannya</a>
        </div>
      </div>
    </section>
  );
}
