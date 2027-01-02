"use client";

import { useEffect, useRef, useState } from "react";
import { TOKO } from "@/lib/toko";

/** Rekening toko dengan tombol salin. */
export default function Rekening() {
  const { bank, nomor, atasNama } = TOKO.rekening;
  const [status, setStatus] = useState("Salin nomor");
  const jeda = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(jeda.current), []);

  const salin = async () => {
    try {
      await navigator.clipboard.writeText(nomor);
      setStatus("Tersalin");
    } catch {
      setStatus("Salin manual ya");
    }
    clearTimeout(jeda.current);
    jeda.current = setTimeout(() => setStatus("Salin nomor"), 2000);
  };

  return (
    <div className="rek">
      <p>Pembayaran hanya melalui rekening ini</p>
      <div>
        <span><b>{bank} {nomor}</b>a.n. {atasNama}</span>
        <button type="button" className="btn alt" onClick={salin}><span aria-live="polite">{status}</span></button>
      </div>
    </div>
  );
}
