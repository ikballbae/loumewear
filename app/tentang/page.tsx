import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/config";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Tentang",
  description:
    "Kenali cerita Loume Wear dari Pekalongan, fokus kami pada potongan celana, rok, dan atasan harian, serta cara menghubungi kami.",
};

const brandPoints = [
  {
    judul: "Bahan lembut yang nyaman dipakai",
    isi: "Kami memilih kain yang tidak kaku dan tetap adem saat dipakai beraktivitas dari pagi sampai malam, baik untuk kerja maupun agenda santai.",
  },
  {
    judul: "Jahitan rapi di setiap potongan",
    isi: "Setiap celana highwaist, rok midi, dan atasan kami dikerjakan dengan detail jahitan yang bersih agar bentuk pakaian tetap terjaga setelah dicuci berulang kali.",
  },
  {
    judul: "Potongan pas untuk berbagai bentuk tubuh",
    isi: "Model wide leg, A-line, sampai pinggang karet dibuat supaya tetap pas dan lega dipakai duduk lama.",
  },
];

export default function TentangPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto w-full max-w-[1280px] flex-1 px-4 pt-10 pb-16 md:px-6 md:pt-14 md:pb-24">
        {/* Pembuka editorial asimetris */}
        <section className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6 lg:pb-4">
            <h1 className="text-[clamp(2rem,3.8vw,3.25rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-text-main">
              <span className="font-accent font-normal text-muted-pink">
                Tentang
              </span>{" "}
              Loume Wear
            </h1>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-text-soft md:text-base">
              Kami memulai Loume Wear dari Pekalongan dengan satu keinginan
              sederhana: membuat celana, rok, dan atasan harian yang nyaman
              dipakai tanpa terlihat berlebihan.
            </p>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-text-soft md:text-base">
              Baju yang enak dipakai biasanya yang paling sering kamu ambil dari
              lemari. Warnanya netral, potongannya rapi, dan gampang dipadukan
              dengan baju lain yang sudah kamu punya.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/koleksi"
                className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-muted-pink px-7 py-3 text-sm font-semibold text-white transition-colors hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-pink focus-visible:ring-offset-2"
              >
                Lihat Koleksi
              </Link>
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-muted-pink/35 bg-white px-7 py-3 text-sm font-semibold text-muted-pink transition-colors hover:border-muted-pink hover:bg-pearl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-pink focus-visible:ring-offset-2"
              >
                Tanya lewat WhatsApp
              </a>
            </div>
          </div>

          {/* Dua foto editorial berdampingan */}
          <div className="grid grid-cols-12 items-end gap-3 md:gap-4 lg:col-span-6">
            <div className="relative col-span-5 aspect-[4/5] overflow-hidden rounded-[24px] bg-surface md:rounded-[28px]">
              <Image
                src="/images/about-small.jpeg"
                alt="Detail potongan dan warna harian Loume Wear"
                fill
                priority
                sizes="(max-width: 1024px) 40vw, 22vw"
                className="object-cover"
              />
            </div>
            <div className="relative col-span-7 aspect-[4/4.3] overflow-hidden rounded-[24px] bg-pearl md:rounded-[32px]">
              <Image
                src="/images/effortless-loume.jpeg"
                alt="Koleksi daily wear Loume Wear"
                fill
                priority
                sizes="(max-width: 1024px) 58vw, 30vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* Hal yang kami jaga di setiap produk */}
        <section
          aria-labelledby="prinsip-kami"
          className="mt-16 grid grid-cols-1 gap-8 border-t border-muted-pink/15 pt-14 md:mt-24 md:pt-16 lg:grid-cols-12"
        >
          <div className="lg:col-span-4">
            <h2
              id="prinsip-kami"
              className="text-[clamp(1.6rem,2.6vw,2.2rem)] font-semibold leading-tight tracking-[-0.02em] text-text-main"
            >
              Yang kami jaga di setiap{" "}
              <span className="font-accent font-normal text-muted-pink">
                potongan
              </span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-text-soft md:text-[15px]">
              Fokus kami ada pada pakaian harian seperti celana panjang, rok
              midi, dan atasan dengan bahan yang enak dipakai lama.
            </p>
          </div>

          <div className="divide-y divide-muted-pink/15 lg:col-span-8">
            {brandPoints.map((point) => (
              <div key={point.judul} className="py-5 first:pt-0 last:pb-0">
                <h3 className="text-base font-semibold text-text-main md:text-lg">
                  {point.judul}
                </h3>
                <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-text-soft md:text-[15px]">
                  {point.isi}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Cara belanja & kontak resmi */}
        <section
          aria-labelledby="belanja-resmi"
          className="mt-16 rounded-[28px] bg-surface p-7 md:mt-24 md:rounded-[34px] md:p-12"
        >
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <h2
                id="belanja-resmi"
                className="text-[clamp(1.5rem,2.4vw,2rem)] font-semibold tracking-[-0.02em] text-text-main"
              >
                Temukan kami di{" "}
                <span className="font-accent font-normal text-muted-pink">
                  kanal resmi
                </span>
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-text-soft md:text-[15px]">
                Kami berbasis di {SITE_CONFIG.location}. Untuk cek stok, detail
                ukuran, atau pemesanan langsung, kamu bisa belanja lewat TikTok
                Shop atau menyapa kami lewat Instagram dan WhatsApp.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={SITE_CONFIG.tiktokShopUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-muted-pink px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-pink focus-visible:ring-offset-2"
              >
                TikTok Shop
              </a>
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-muted-pink/30 bg-white px-6 py-2.5 text-sm font-semibold text-text-main transition-colors hover:border-muted-pink hover:text-muted-pink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-pink focus-visible:ring-offset-2"
              >
                Instagram {SITE_CONFIG.brandHandle}
              </a>
            </div>
          </div>

          <p className="mt-6 border-t border-muted-pink/15 pt-5 text-sm text-text-soft">
            WhatsApp:{" "}
            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-muted-pink hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-pink"
            >
              {SITE_CONFIG.whatsapp}
            </a>{" "}
            <span className="mx-2 text-text-soft/50">·</span>{" "}
            {SITE_CONFIG.location}
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
