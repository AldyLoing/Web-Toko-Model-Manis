import Image from "next/image";
import type { Produk } from "@/lib/produk";
import { fotoKatalog } from "@/lib/varian";

export default function FotoProduk({ produk, sizes, src }: { produk: Produk; sizes: string; src?: string }) {
  return <Image src={src ?? fotoKatalog(produk)} alt={produk.nama} width={900} height={900} sizes={sizes} className={produk.kategori === "Wig" ? "atas" : undefined} />;
}
