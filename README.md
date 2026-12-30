# Web Model Manis

Next.js 16, React 19, TypeScript. Butuh Node.js 20.9 atau lebih baru.

    npm install
    npm run dev

Buka http://localhost:3000. Untuk versi produksi: `npm run build`, lalu `npm start`.

## Yang sering diubah
- `lib/produk.ts`: produk, harga, kategori, dan rel gantungan. Harga `0` tampil sebagai "Tanya harga".
- `components/FotoUtama.tsx`: foto besar yang bergantian di atas. Tambah atau ganti fotonya di daftar `SOROTAN`.
- `components/Pembuka.tsx`: bagian paling atas. Foto kategorinya ada di `public/kategori/` (480×400). Kalau ada versi transparan bernama `[kategori]-T.webp` atau `[kategori]-T.png`, versi itu yang dipakai.
- `lib/detail.ts`: isi pop-up detail (keterangan, ukuran, pilihan warna, link Tokopedia). Tiap produk harus punya satu entri.
- `lib/toko.ts`: nomor WhatsApp, alamat, jam buka, dan link media sosial.
- `public/produk/`: foto produk. Logo ada di `public/img/`. Nama file sama dengan `id` produk.
- `lib/galeri.ts`: galeri sanggul. Fotonya di `public/galeri/`: `[kode]-T.webp` transparan, `[kode]-G1.webp` foto gaya.
- `lib/foto-varian.json`: foto tiap warna atau model, diambil dari Tokopedia. Setelah mengubahnya, jalankan `node alat/unduh-foto-varian.mjs`. Hasilnya di `public/varian/`.
- `components/NavBawah.tsx`: menu di bawah layar HP. `components/GerakHp.tsx`: animasi HP, dipicu posisi di layar.
- `app/globals.css`: seluruh tampilan.
- `components/`: satu file per bagian halaman.

## Lainnya
- `logo/`: logo HD (SVG dan PNG 3000 px). `logo-ejaan-benar` memakai tulisan "ACCESSORIES".
  Untuk memakainya, salin SVG-nya ke `public/img/logo.svg` dan `app/icon.svg`.
- `versi-html/`: versi lama tanpa Next.js.
