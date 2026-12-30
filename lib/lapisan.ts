"use client";

/**
 * Pop-up dan keranjang yang ikut tombol kembali di HP: menekan "kembali" menutup lapisan teratas, bukan webnya.
 */
type Lapisan = { tutup: () => void };
const tumpukan: Lapisan[] = [];
let terpasang = false;

export function bukaLapisan(tutup: () => void): Lapisan {
  if (!terpasang) {
    terpasang = true;
    addEventListener("popstate", () => tumpukan.pop()?.tutup());
  }
  const lapisan = { tutup };
  tumpukan.push(lapisan);
  // Alamat dengan #katalog membuat halaman menggulir lagi ke sana saat kembali, jadi tandanya dilepas dulu.
  if (location.hash) history.replaceState(null, "", location.pathname + location.search);
  history.pushState(null, "");
  return lapisan;
}

/** Menutup lewat riwayat, supaya tidak ada langkah "kembali" yang tertinggal. */
export function tutupLapisan(lapisan: Lapisan | null) {
  if (lapisan && tumpukan.at(-1) === lapisan) history.back();
}
