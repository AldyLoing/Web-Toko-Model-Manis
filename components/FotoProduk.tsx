import Image from "next/image";
import type { Produk } from "@/lib/produk";

export default function FotoProduk({ produk, sizes, src }: { produk: Produk; sizes: string; src?: string }) {
  return <Image src={src ?? `/produk/${produk.id}.jpg`} alt={produk.nama} width={900} height={900} sizes={sizes} className={produk.kategori === "Wig" ? "atas" : undefined} />;
}
