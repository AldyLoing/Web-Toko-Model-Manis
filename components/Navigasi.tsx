import Image from "next/image";
import Keranjang from "./Keranjang";

export default function Navigasi() {
  return (
    <header className="nav">
      <div className="in">
        <a className="logo" href="#top">
          <Image src="/img/logo.svg" alt="Logo Model Manis RTL" width={60} height={60} />
          Model Manis
        </a>
        <a className="l" href="#sanggul">Koleksi aksesoris sanggul</a>
        <a className="l" href="#katalog">Katalog</a>
        <a className="l tb" href="#pesan">Cara pesan</a>
        <a className="l hp" href="#lokasi">Lokasi</a>
        <Keranjang />
      </div>
    </header>
  );
}
