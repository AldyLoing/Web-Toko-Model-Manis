import CaraPesan from "@/components/CaraPesan";
import DetailProduk from "@/components/DetailProduk";
import GaleriSanggul from "@/components/GaleriSanggul";
import GerakHp from "@/components/GerakHp";
import Katalog from "@/components/Katalog";
import Lokasi, { Kaki } from "@/components/Lokasi";
import NavBawah from "@/components/NavBawah";
import Navigasi from "@/components/Navigasi";
import Pembuka from "@/components/Pembuka";
import RelGantungan from "@/components/RelGantungan";
import { fotoPolosKategori } from "@/lib/foto-kategori";

export default function Home() {
  return (
    <>
      <Navigasi />
      <main id="top">
        <Pembuka polos={fotoPolosKategori()} />
        <RelGantungan />
        <GaleriSanggul />
        <Katalog />
        <CaraPesan />
        <Lokasi />
      </main>
      <Kaki />
      <NavBawah />
      <DetailProduk />
      <GerakHp />
    </>
  );
}
