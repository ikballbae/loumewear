import { SITE_CONFIG } from "@/lib/config";

export type ProductCategory = "Celana" | "Rok" | "Atasan";

export interface Product {
  id: string;
  slug: string;
  nama: string;
  subjudul: string;
  kategori: ProductCategory;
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
    harga: 60000,
    hargaCoret: 116500,
    diskon: "-48%",
    gambar: "/images/audy-skirt-black.jpeg",
    deskripsi:
      "Rok midi potongan A-line yang jatuh lembut dan memberi siluet jenjang tanpa terasa kaku untuk aktivitas seharian.",
    linkTikTokShop: SITE_CONFIG.tiktokShopUrl,
    isBestSeller: true,
  },
  {
    id: "batwing-blouse",
    slug: "batwing-blouse",
    nama: "Batwing Blouse",
    subjudul: "Atasan Rayon Lengan Balon",
    kategori: "Atasan",
    harga: 53458,
    hargaCoret: 121000,
    diskon: "-56%",
    gambar: "/images/blouse.webp",
    deskripsi:
      "Blouse atasan batwing lengan balon berbahan rayon premium dengan kerah shanghai, leher kerut, dan perut karet yang nyaman.",
    linkTikTokShop: SITE_CONFIG.tiktokShopUrl,
    isNewArrival: true,
  },
  {
    id: "dea-pants",
    slug: "dea-pants",
    nama: "Dea Pants",
    subjudul: "Celana Highwaist Long",
    kategori: "Celana",
    harga: 93000,
    hargaCoret: 189000,
    diskon: "-51%",
    gambar: "/images/deapants.jpeg",
    deskripsi:
      "Celana panjang highwaist berpotongan rapi dengan pinggang nyaman, pas dipadukan dengan atasan kasual maupun kemeja kerja.",
    linkTikTokShop: SITE_CONFIG.tiktokShopUrl,
    isBestSeller: true,
    isNewArrival: true,
  },
  {
    id: "oro-pants",
    slug: "oro-pants",
    nama: "Oro Pants",
    subjudul: "Celana Highwaist Culotte",
    kategori: "Celana",
    harga: 64500,
    hargaCoret: 108000,
    diskon: "-40%",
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
    harga: 122850,
    hargaCoret: 135000,
    diskon: "-9%",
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
    harga: 64500,
    hargaCoret: 121000,
    diskon: "-47%",
    gambar: "/images/stripe.jpeg",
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
    harga: 64500,
    hargaCoret: 108000,
    diskon: "-40%",
    gambar: "/images/knitlong.jpeg",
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
    harga: 64500,
    hargaCoret: 124000,
    diskon: "-48%",
    gambar: "/images/scubacutbray.jpeg",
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
