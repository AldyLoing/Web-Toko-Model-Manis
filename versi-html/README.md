# Web Model Manis

Web statis, tanpa instalasi. Buka `index.html` di browser.

- `index.html`: seluruh halaman (tampilan, isi, keranjang, pesan WhatsApp)
- `img/`: foto produk dari toko Tokopedia, plus `logo.svg` yang dipakai web.
  Akhiran `-b` adalah foto besar di etalase depan.
- `logo/`: logo HD. SVG untuk cetak ukuran berapa pun, PNG 3000 px latar transparan.
  `logo-ejaan-benar` memakai tulisan "ACCESSORIES". Untuk memakainya di web,
  salin `logo-ejaan-benar.svg` ke `img/logo.svg`.

## Mengubah produk
Cari `DAFTAR PRODUK` di `index.html`. Formatnya:

    ['openrose','Semanggi Open Rose',22000,'Sanggul']

Urutannya: nama file foto tanpa `.jpg`, nama produk, harga, kategori
(Wig, Sanggul, Rambut, Bros, atau Perhiasan). Harga `0` tampil sebagai "Tanya harga".
Produk baru: taruh fotonya di `img/`, lalu tambahkan satu baris.

Isi etalase ada di `ETALASE DEPAN`, isi rel gantungan ada di `REL GANTUNGAN`.

## Mengubah nomor WhatsApp
Cari `6285142919696` di `index.html` dan ganti semuanya.

## Mengonlinekan
Unggah `index.html` dan folder `img` ke hosting statis, misalnya Netlify,
Cloudflare Pages, atau hosting biasa. Internet diperlukan untuk memuat font.
