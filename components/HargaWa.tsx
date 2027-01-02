import { cariProduk } from "@/lib/produk";
import { TOKO, tautanWa } from "@/lib/toko";

const Ikon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3.5a8.5 8.5 0 0 0-7.3 12.8L3.5 20.5l4.3-1.1A8.5 8.5 0 1 0 12 3.5Z" />
    <path d="M8.5 10.5h7M8.5 13.8h4.5" />
  </svg>
);

/** Baris kecil di bawah harga pada kartu produk. */
export const LabelWa = () => <small className="lw"><Ikon />Harga spesial via WA</small>;

/** Tombol di pop-up yang membuka WhatsApp dengan nama produk dan pilihannya sudah tertulis. */
export function TanyaWa({ id, varian }: { id: string; varian: string }) {
  const { nama } = cariProduk(id);
  const pesan = `Halo ${TOKO.nama}, saya lihat ${nama}${varian ? ` (${varian})` : ""} di web. Berapa harga spesialnya kalau pesan lewat WA?`;
  return (
    <a className="tw" href={tautanWa(pesan)} target="_blank" rel="noopener noreferrer">
      <Ikon />
      <span>
        <b>Dapatkan harga spesial lewat WA</b>
        Harga langsung dari toko, tanya di sini
      </span>
    </a>
  );
}
