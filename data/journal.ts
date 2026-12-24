export interface JournalArticle {
  id: string;
  slug: string;
  kategori: "Tips Styling" | "Panduan Fit" | "Daily Edit";
  judul: string;
  ringkasan: string;
  isi: string[];
  gambar?: string;
  variant: "photo" | "pearl" | "pink-pearl";
}

export const journalArticles: JournalArticle[] = [
  {
    id: "wide-leg-kantor",
    slug: "cara-padu-padan-wide-leg-pants-untuk-ke-kantor",
    kategori: "Tips Styling",
    judul: "Cara Padu Padan Wide Leg Pants untuk ke Kantor",
    ringkasan:
      "Supaya celana longgar tetap terlihat rapi ke kantor, padukan dengan kemeja pas badan seperti Stripe Kemeja yang dimasukkan dan sepatu datar warna netral.",
    isi: [
      "Celana longgar sering terlihat terlalu santai kalau atasannya ikut kebesaran. Supaya tetap pantas dipakai ke kantor, pilih atasan yang pas di badan seperti Stripe Kemeja lalu masukkan ke dalam celana agar garis pinggang terlihat rapi.",
      "Untuk warna, pasangkan celana netral seperti abu-abu, krem, atau putih tulang dengan sepatu datar atau pantofel simpel. Tambahan ikat pinggang tipis warna cokelat atau hitam sudah cukup bikin tampilan lebih rapi.",
      "Kalau ruangan kerjamu dingin, tambahkan blazer atau kardigan dengan panjang sebatas pinggul. Hindari outer yang terlalu panjang supaya potongan celana wide leg tetap terlihat jelas.",
    ],
    gambar: "/images/look1.jpeg",
    variant: "photo",
  },
  {
    id: "pilih-highwaist",
    slug: "memilih-potongan-highwaist-yang-nyaman-seharian",
    kategori: "Panduan Fit",
    judul: "Memilih Potongan Highwaist yang Nyaman Seharian",
    ringkasan:
      "Selain bikin kaki terlihat lebih jenjang, celana atau rok highwaist yang pas seharusnya tidak menekan perut saat dipakai duduk lama.",
    isi: [
      "Saat memilih celana atau rok highwaist seperti Dea Pants dan Mermaid Skirt, jangan cuma cek ukuran pas berdiri. Perhatikan juga rasa di bagian pinggang saat duduk, karena area perut butuh sedikit ruang lebih.",
      "Pilih bahan yang sedikit melar atau model dengan karet rapi di belakang pinggang. Jadi baju tetap enak dipakai gerak tanpa terasa sesak di siang hari.",
      "Untuk panjangnya, usahakan ujung bawah celana berada sedikit di atas lantai saat kamu memakai sepatu harianmu, supaya tidak gampang kotor atau terinjak.",
    ],
    variant: "pearl",
  },
  {
    id: "capsule-daily-wear",
    slug: "membangun-capsule-wardrobe-dari-lima-item-dasar",
    kategori: "Daily Edit",
    judul: "Lima Item Dasar agar Tidak Bingung Pilih Baju",
    ringkasan:
      "Satu rok A-line, dua celana netral, dan dua atasan sudah cukup dipakai bergantian untuk kerja, kuliah, maupun akhir pekan.",
    isi: [
      "Lemari yang penuh sering malah bikin bingung mau pakai baju apa setiap pagi. Mulai dari beberapa potong pakaian warna netral seperti hitam, putih tulang, krem, atau cokelat tua supaya gampang dipadukan satu sama lain.",
      "Kombinasi yang aman adalah Audy Skirt untuk acara santai maupun rapi, Dea Pants atau Knit Long untuk aktivitas seharian, serta dua atasan seperti Stripe Kemeja dan Batwing Blouse.",
      "Sebelum beli model baru, coba cek dulu apakah baju itu bisa dipasangkan dengan minimal dua item yang sudah ada di lemarimu. Jadi semuanya benar-benar terpakai.",
    ],
    variant: "pink-pearl",
  },
];
