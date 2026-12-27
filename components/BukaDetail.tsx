"use client";

import { bukaDetail } from "@/lib/popup";

export default function BukaDetail({ id, nama, children }: { id: string; nama: string; children: React.ReactNode }) {
  return (
    <button type="button" className="foto" aria-label={`Lihat detail ${nama}`} onClick={() => bukaDetail(id)}>
      {children}
    </button>
  );
}
