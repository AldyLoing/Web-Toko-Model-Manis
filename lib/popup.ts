"use client";

import { useSyncExternalStore } from "react";

let aktif: string | null = null;
const pendengar = new Set<() => void>();

function atur(id: string | null) {
  aktif = id;
  pendengar.forEach((beritahu) => beritahu());
}

export const bukaDetail = (id: string) => atur(id);
export const tutupDetail = () => atur(null);

export const useDetailAktif = () =>
  useSyncExternalStore(
    (beritahu) => {
      pendengar.add(beritahu);
      return () => {
        pendengar.delete(beritahu);
      };
    },
    () => aktif,
    () => null,
  );
