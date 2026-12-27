import Image from "next/image";
import type { Produk } from "@/lib/produk";

export default function FotoProduk({ produk, sizes }: { produk: Produk; sizes: string }) {
  return <Image src={`/produk/${produk.id}.jpg`} alt={produk.nama} width={900} height={900} sizes={sizes} className={produk.kategori === "Wig" ? "atas" : undefined} />;
}
