export const TOKO = {
  nama: "Model Manis",
  /** Nomor yang menerima pesanan dari keranjang */
  waPesanan: "6285142919696",
  wa: [
    { nomor: "6285142919696", tampil: "0851-4291-9696" },
    { nomor: "6282293841236", tampil: "0822-9384-1236" },
  ],
  /** Satu-satunya rekening untuk pembayaran */
  rekening: { bank: "BCA", nomor: "0401287808", atasNama: "Liga Pinda S" },
  telepon: "0361-437191",
  alamat: "Jl. Wahidin No. 34, Pemecutan Kaja, Denpasar Utara, Bali.",
  petunjuk: "Jalan satu arah, toko ada di sisi kanan.",
  jam: "08.00–21.00 WITA",
  maps: "https://www.google.com/maps/search/?api=1&query=Model+Manis+Rtl+Jl+Wahidin+No+34+Denpasar",
  tokopedia: "https://www.tokopedia.com/mmrtl",
  ulasan: "https://www.tokopedia.com/mmrtl/review",
  shopee: "https://shopee.co.id/modelmanis34",
  instagram: "https://www.instagram.com/modelmanis_rtl/",
  tiktok: "https://www.tiktok.com/@modelmanisrtl",
  facebook: "https://www.facebook.com/tokomodelmanis/",
  /** Web ORDERS, pembuat web ini */
  pembuat: "https://www.teamorders2k25.com/",
};

/** Tautan WhatsApp ke nomor pesanan dengan pesan yang sudah tertulis. */
export const tautanWa = (pesan: string) => `https://wa.me/${TOKO.waPesanan}?text=${encodeURIComponent(pesan)}`;
