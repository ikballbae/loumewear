"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { journalArticles, type JournalArticle } from "@/data/journal";
import { SITE_CONFIG } from "@/lib/config";

type FilterCategory = "Semua" | JournalArticle["kategori"];

const CATEGORIES: FilterCategory[] = [
  "Semua",
  "Tips Styling",
  "Panduan Fit",
  "Daily Edit",
];

export function JournalList() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>("Semua");

  const visibleArticles =
    activeCategory === "Semua"
      ? journalArticles
      : journalArticles.filter((article) => article.kategori === activeCategory);

  return (
    <div className="mx-auto w-full max-w-[1280px] px-4 pt-10 pb-16 md:px-6 md:pt-14 md:pb-24">
      {/* Header halaman */}
      <header className="flex flex-col gap-3 border-b border-muted-pink/15 pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-text-main">
            <span className="font-accent font-normal text-muted-pink">
              Loume
            </span>{" "}
            Journal
          </h1>
          <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-text-soft md:text-[15px]">
            Tips sederhana soal cara memadukan baju, memilih celana highwaist
            yang nyaman, dan merapikan pilihan baju harian.
          </p>
        </div>

        <p className="shrink-0 text-sm font-medium text-text-soft">
          {visibleArticles.length} artikel
        </p>
      </header>

      {/* Filter kategori */}
      <div
        role="group"
        aria-label="Filter kategori artikel"
        className="mt-7 flex flex-wrap items-center gap-2"
      >
        {CATEGORIES.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveCategory(category)}
              className={`inline-flex min-h-[44px] items-center justify-center rounded-full px-5 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-pink focus-visible:ring-offset-2 ${
                isActive
                  ? "bg-muted-pink text-white"
                  : "bg-surface text-text-main hover:bg-pearl hover:text-muted-pink"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Daftar artikel lengkap */}
      <div className="mt-8 space-y-6 md:space-y-8">
        {visibleArticles.map((article) => {
          if (article.gambar) {
            return (
              <article
                key={article.id}
                id={article.id}
                className="scroll-mt-28 grid grid-cols-1 overflow-hidden rounded-[28px] bg-surface md:rounded-[34px] lg:grid-cols-12"
              >
                <div className="relative aspect-[4/3] w-full bg-pearl lg:col-span-5 lg:aspect-auto lg:min-h-[380px]">
                  <Image
                    src={article.gambar}
                    alt={article.judul}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-center"
                  />
                </div>

                <div className="flex flex-col justify-center p-7 md:p-10 lg:col-span-7">
                  <span className="w-fit rounded-full bg-muted-pink px-3.5 py-1 text-xs font-semibold text-white">
                    {article.kategori}
                  </span>
                  <h2 className="mt-4 text-[clamp(1.4rem,2.4vw,2rem)] font-semibold leading-snug tracking-[-0.015em] text-text-main">
                    {article.judul}
                  </h2>
                  <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-text-soft md:text-[15px]">
                    {article.isi.map((paragraf, idx) => (
                      <p key={idx}>{paragraf}</p>
                    ))}
                  </div>
                </div>
              </article>
            );
          }

          return (
            <article
              key={article.id}
              id={article.id}
              className="scroll-mt-28 grid grid-cols-1 gap-5 rounded-[28px] border border-muted-pink/15 bg-white p-7 md:rounded-[34px] md:p-10 lg:grid-cols-12 lg:gap-8"
            >
              <div className="lg:col-span-4">
                <span className="inline-block rounded-full bg-pearl px-3.5 py-1 text-xs font-semibold text-muted-pink">
                  {article.kategori}
                </span>
                <h2 className="mt-3.5 text-xl font-semibold leading-snug tracking-[-0.015em] text-text-main md:text-2xl">
                  {article.judul}
                </h2>
              </div>

              <div className="space-y-3.5 text-sm leading-relaxed text-text-soft md:text-[15px] lg:col-span-8">
                {article.isi.map((paragraf, idx) => (
                  <p key={idx}>{paragraf}</p>
                ))}
              </div>
            </article>
          );
        })}
      </div>

      {/* Ajakan ke katalog */}
      <aside className="mt-14 flex flex-col items-start justify-between gap-5 rounded-[28px] bg-surface p-7 md:mt-20 md:flex-row md:items-center md:p-10">
        <div>
          <h2 className="text-xl font-semibold tracking-[-0.015em] text-text-main md:text-2xl">
            Mau langsung cek model yang dibahas?
          </h2>
          <p className="mt-1.5 max-w-lg text-sm leading-relaxed text-text-soft">
            Lihat seluruh koleksi celana, rok, dan atasan Loume Wear atau tanya
            soal ukuran lewat WhatsApp {SITE_CONFIG.whatsapp}.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/koleksi"
            className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-muted-pink px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-pink focus-visible:ring-offset-2"
          >
            Lihat Koleksi
          </Link>
          <a
            href={SITE_CONFIG.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-muted-pink/30 bg-white px-6 py-2.5 text-sm font-semibold text-text-main transition-colors hover:border-muted-pink hover:text-muted-pink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-pink focus-visible:ring-offset-2"
          >
            Chat WhatsApp
          </a>
        </div>
      </aside>
    </div>
  );
}
