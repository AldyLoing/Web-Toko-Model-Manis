"use client";

import { useKeranjang } from "@/lib/keranjang";
import { bukaKeranjang } from "@/lib/popup";
import { TOKO } from "@/lib/toko";

const TANYA = `https://wa.me/${TOKO.waPesanan}?text=${encodeURIComponent(`Halo ${TOKO.nama}, saya mau tanya.`)}`;

function Ikon({ children }: { children: React.ReactNode }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}

/** Menu tetap di bawah layar, hanya tampil di HP dan tablet. */
export default function NavBawah() {
  const { jumlah } = useKeranjang();
  return (
    <nav className="nb" aria-label="Menu utama">
      <a href="#top">
        <Ikon><path d="M4 11l8-7 8 7v9h-5.5v-6h-5v6H4z" /></Ikon>
        Beranda
      </a>
      <a href="#katalog">
        <Ikon><path d="M4 4h6.5v6.5H4zM13.5 4H20v6.5h-6.5zM4 13.5h6.5V20H4zM13.5 13.5H20V20h-6.5z" /></Ikon>
        Katalog
      </a>
      <button type="button" onClick={bukaKeranjang} aria-label={`Keranjang, ${jumlah} barang`}>
        <Ikon><path d="M5 8h14l-1.2 12H6.2zM8.5 8V7a3.5 3.5 0 017 0v1" /></Ikon>
        Keranjang
        {jumlah > 0 && <i key={jumlah}>{jumlah}</i>}
      </button>
      <a href={TANYA} target="_blank" rel="noopener noreferrer">
        <Ikon><path d="M4 20l1.3-4.2A8 8 0 118.4 18.8zM8.8 10.5h.01M12 10.5h.01M15.2 10.5h.01" /></Ikon>
        WhatsApp
      </a>
    </nav>
  );
}
