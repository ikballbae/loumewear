export interface JournalArticle {
  id: string;
  slug: string;
  kategori: string;
  judul: string;
  ringkasan: string;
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
      "Kunci tampil rapi dengan celana longgar ada pada proporsi atasan. Padukan Etta Pants dengan Stripe Kemeja yang dimasukkan rapi dan flat shoes bernuansa netral agar siluet tetap seimbang seharian.",
    gambar: "/images/journal-styling.svg",
    variant: "photo",
  },
  {
    id: "pilih-highwaist",
    slug: "memilih-potongan-highwaist-yang-nyaman-seharian",
    kategori: "Panduan Fit",
    judul: "Memilih Potongan Highwaist yang Nyaman Seharian",
    ringkasan:
      "Highwaist yang baik bukan hanya soal tampilan jenjang, tetapi juga lingkar pinggang yang tidak menekan saat duduk lama. Simak detail bahan dan potongan yang paling ramah untuk aktivitas harian.",
    variant: "pearl",
  },
  {
    id: "capsule-daily-wear",
    slug: "membangun-capsule-wardrobe-dari-lima-item-dasar",
    kategori: "Daily Edit",
    judul: "Membangun Capsule Wardrobe dari Lima Item Dasar",
    ringkasan:
      "Satu rok A-line, dua celana netral, dan kemeja fitted sudah cukup menciptakan belasan kombinasi outfit. Pilih palet warna lembut agar setiap potongan mudah saling dipadukan.",
    variant: "pink-pearl",
  },
];
