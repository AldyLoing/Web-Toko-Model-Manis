import BungaSanggul from "@/components/BungaSanggul";
import CaraPesan from "@/components/CaraPesan";
import DetailProduk from "@/components/DetailProduk";
import Etalase from "@/components/Etalase";
import Katalog from "@/components/Katalog";
import Lokasi, { Kaki } from "@/components/Lokasi";
import Navigasi from "@/components/Navigasi";
import RelGantungan from "@/components/RelGantungan";

export default function Home() {
  return (
    <>
      <Navigasi />
      <main id="top">
        <Etalase />
        <RelGantungan />
        <BungaSanggul />
        <Katalog />
        <CaraPesan />
        <Lokasi />
      </main>
      <Kaki />
      <DetailProduk />
    </>
  );
}
