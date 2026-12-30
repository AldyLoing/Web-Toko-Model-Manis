import daftar from "./foto-varian.json";

const FOTO: Record<string, Record<string, string>> = daftar;
const siput = (teks: string) => teks.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Foto satu varian di public/varian, atau undefined kalau varian itu tidak ada di foto-varian.json. */
export const fotoVarian = (id: string, nilai: string): string | undefined =>
  FOTO[id]?.[nilai] ? `/varian/${id}-${siput(nilai)}.webp` : undefined;
