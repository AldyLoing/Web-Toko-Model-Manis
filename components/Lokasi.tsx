import Image from "next/image";
import { TOKO } from "@/lib/toko";

export default function Lokasi() {
  return (
    <section className="band loc" id="lokasi">
      <div className="in">
        <h2>Mampir ke toko, buka setiap hari</h2>
        <div>
          <h3>Alamat</h3>
          <p>{TOKO.alamat} {TOKO.petunjuk}</p>
          <a className="btn" href={TOKO.maps}>Buka Google Maps</a>
        </div>
        <div>
          <h3>Jam buka</h3>
          <p>Senin sampai Minggu<br />{TOKO.jam}</p>
        </div>
        <div>
          <h3>Hubungi kami</h3>
          <ul>
            {TOKO.wa.map((w) => (
              <li key={w.nomor}><a href={`https://wa.me/${w.nomor}`}>WhatsApp {w.tampil}</a></li>
            ))}
            <li>Telepon {TOKO.telepon}</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Kaki() {
  return (
    <footer className="foot">
      <div className="in">
        <span className="logo"><Image src="/img/logo.svg" alt="" width={84} height={84} />Model Manis</span>
        <nav aria-label="Media sosial">
          <a href={TOKO.instagram}>Instagram</a>
          <a href={TOKO.tiktok}>TikTok</a>
          <a href={TOKO.facebook}>Facebook</a>
        </nav>
        <div className="ps">
          <a className="pw" href={TOKO.pembuat} target="_blank" rel="noopener">
            Powered by
            <Image src="/img/orders.webp" alt="ORDERS" width={600} height={157} sizes="120px" />
          </a>
        </div>
      </div>
    </footer>
  );
}
