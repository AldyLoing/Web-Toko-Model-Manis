"use client";

import { useEffect } from "react";

/**
 * Animasi untuk layar sentuh. Di laptop animasinya mengikuti kursor (lihat :hover di globals.css);
 * di HP pemicunya posisi di layar, lewat atribut data-gerak.
 */
export default function GerakHp() {
  useEffect(() => {
    if (!matchMedia("(hover: none)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const pengamat: IntersectionObserver[] = [];
    const jeda = new Map<Element, ReturnType<typeof setTimeout>>();

    const amati = (pemilih: string, pilihan: IntersectionObserverInit, tunda = 0) => {
      const io = new IntersectionObserver((daftar) => {
        for (const { target, isIntersecting } of daftar) {
          clearTimeout(jeda.get(target));
          if (isIntersecting) jeda.set(target, setTimeout(() => target.setAttribute("data-gerak", ""), tunda));
          else target.removeAttribute("data-gerak");
        }
      }, pilihan);
      document.querySelectorAll(pemilih).forEach((el) => io.observe(el));
      pengamat.push(io);
    };
    const tengah = { rootMargin: "-25% -40% -25% -40%" };
    amati(".h", { threshold: 0.7 });
    amati(".mg", tengah, 1000);
    amati(".strip button", tengah);

    // Kategori muncul bergiliran, hanya kalau belum terlihat saat halaman dibuka.
    const kategori = document.querySelector(".kats");
    if (kategori && kategori.getBoundingClientRect().top > innerHeight * 0.85) {
      kategori.setAttribute("data-gerak", "siap");
      const io = new IntersectionObserver(([{ isIntersecting }]) => {
        if (!isIntersecting) return;
        kategori.setAttribute("data-gerak", "masuk");
        io.disconnect();
      }, { rootMargin: "0px 0px -12% 0px" });
      io.observe(kategori);
      pengamat.push(io);
    }

    // Safari di iPhone baru menjalankan :active kalau ada pendengar sentuhan.
    const sentuh = () => {};
    document.addEventListener("touchstart", sentuh, { passive: true });
    return () => {
      pengamat.forEach((io) => io.disconnect());
      jeda.forEach((j) => clearTimeout(j));
      kategori?.removeAttribute("data-gerak");
      document.removeEventListener("touchstart", sentuh);
    };
  }, []);
  return null;
}
