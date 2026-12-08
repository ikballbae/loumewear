import { SITE_CONFIG } from "@/lib/config";

export type ProductCategory = "Celana" | "Rok" | "Atasan";

export interface Product {
  id: string;
  slug: string;
  nama: string;
  subjudul: string;
  kategori: ProductCategory;
  // TODO: Ganti semua harga & hargaCoret placeholder dengan harga final dalam Rupiah
  harga: number;
  hargaCoret?: number;
  diskon?: string;
  gambar: string;
  deskripsi: string;
  linkTikTokShop: string;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
}

export const products: Product[] = [
  {
    id: "audy-skirt",
    slug: "audy-skirt",
    nama: "Audy Skirt",
    subjudul: "A Line Midi Skirt",
    kategori: "Rok",
    harga: 169000, // TODO: Ganti harga final
    hargaCoret: 199000, // TODO: Ganti harga coret final
    diskon: "-15%",
    gambar: "/images/audy-skirt-black.jpeg",
    deskripsi:
      "Rok midi potongan A-line yang jatuh lembut dan memberi siluet jenjang tanpa terasa kaku untuk aktivitas seharian.",
    linkTikTokShop: SITE_CONFIG.tiktokShopUrl,
    isBestSeller: true,
  },
  {
    id: "dea-pants",
    slug: "dea-pants",
    nama: "Dea Pants",
    subjudul: "Celana Highwaist Long",
    kategori: "Celana",
    harga: 95000, // TODO: Ganti harga final
    hargaCoret: 179000, // TODO: Ganti harga coret final
    diskon: "-15%",
    gambar: "/images/deapants.jpeg",
    deskripsi:
      "Celana panjang highwaist berpotongan rapi dengan pinggang nyaman, pas dipadukan dengan atasan kasual maupun kemeja kerja.",
    linkTikTokShop: SITE_CONFIG.tiktokShopUrl,
    isBestSeller: true,
    isNewArrival: true,
  },
  {
    id: "etta-pants",
    slug: "etta-pants",
    nama: "Etta Pants",
    subjudul: "Celana Baggy Wide Leg",
    kategori: "Celana",
    harga: 185000, // TODO: Ganti harga final
    hargaCoret: 219000, // TODO: Ganti harga coret final
    diskon: "-15%",
    gambar: "/images/etta-pants.svg",
    deskripsi:
      "Wide leg pants berpotongan longgar yang ringan dan flowy, memberikan kesan effortless sejak langkah pertama.",
    linkTikTokShop: SITE_CONFIG.tiktokShopUrl,
    isNewArrival: true,
  },
  {
    id: "oro-pants",
    slug: "oro-pants",
    nama: "Oro Pants",
    subjudul: "Celana Highwaist Culotte",
    kategori: "Celana",
    harga: 165000, // TODO: Ganti harga final
    hargaCoret: 189000, // TODO: Ganti harga coret final
    diskon: "-12%",
    gambar: "/images/oro-pants.svg",
    deskripsi:
      "Kulot highwaist dengan lipatan depan yang halus, tetap adem dipakai dari pagi sampai sore.",
    linkTikTokShop: SITE_CONFIG.tiktokShopUrl,
  },
  {
    id: "mermaid-skirt",
    slug: "mermaid-skirt",
    nama: "Mermaid Skirt",
    subjudul: "Rok Wanita Highwaist",
    kategori: "Rok",
    harga: 175000, // TODO: Ganti harga final
    hargaCoret: 199000, // TODO: Ganti harga coret final
    diskon: "-12%",
    gambar: "/images/mermaidskirt.jpeg",
    deskripsi:
      "Rok highwaist dengan flare lembut di bagian bawah yang mengikuti gerak tubuh secara anggun.",
    linkTikTokShop: SITE_CONFIG.tiktokShopUrl,
    isBestSeller: true,
    isNewArrival: true,
  },
  {
    id: "stripe-kemeja",
    slug: "stripe-kemeja",
    nama: "Stripe Kemeja",
    subjudul: "Kemeja Fitted Wanita",
    kategori: "Atasan",
    harga: 159000, // TODO: Ganti harga final
    gambar: "/images/stripe-kemeja.svg",
    deskripsi:
      "Kemeja motif garis halus berpotongan fitted yang rapi, mudah di-tuck in ke celana maupun rok favoritmu.",
    linkTikTokShop: SITE_CONFIG.tiktokShopUrl,
    isNewArrival: true,
  },
  {
    id: "knit-long",
    slug: "knit-long",
    nama: "Knit Long",
    subjudul: "Celana Knit Panjang",
    kategori: "Celana",
    harga: 149000, // TODO: Ganti harga final
    hargaCoret: 175000, // TODO: Ganti harga coret final
    diskon: "-15%",
    gambar: "/images/knit-long.svg",
    deskripsi:
      "Celana knit panjang bertekstur lembut dan elastis, teman paling nyaman untuk hari santai maupun perjalanan.",
    linkTikTokShop: SITE_CONFIG.tiktokShopUrl,
  },
  {
    id: "scuba-cutbray-pants",
    slug: "scuba-cutbray-pants",
    nama: "Scuba Cutbray Pants",
    subjudul: "Celana Cutbray Highwaist",
    kategori: "Celana",
    harga: 155000, // TODO: Ganti harga final
    hargaCoret: 185000, // TODO: Ganti harga coret final
    diskon: "-16%",
    gambar: "/images/scuba-cutbray-pants.svg",
    deskripsi:
      "Celana scuba berpotongan cutbray halus yang memberi efek kaki lebih jenjang dan tidak mudah kusut.",
    linkTikTokShop: SITE_CONFIG.tiktokShopUrl,
    isNewArrival: true,
  },
];

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  })
    .format(amount)
    .replace(/\s+/g, "");
}
