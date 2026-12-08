"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@heroicons/react/24/outline";
import { motion, useReducedMotion } from "framer-motion";
import { products, formatRupiah } from "@/data/products";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const bestSellerItems = products.filter((p) => p.isBestSeller);

export function BestSeller() {
  const [activeIndex, setActiveIndex] = useState(
    Math.min(2, Math.floor(bestSellerItems.length / 2))
  );
  const prefersReducedMotion = useReducedMotion();
  const dragStartX = useRef<number | null>(null);

  const count = bestSellerItems.length;

  const getWrappedIndex = (offset: number) =>
    (activeIndex + offset + count) % count;

  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + count) % count);
  const handleNext = () => setActiveIndex((prev) => (prev + 1) % count);

  const visibleOffsets =
    count < 5
      ? Array.from({ length: count }, (_, index) => index - Math.floor(count / 2))
      : [-2, -1, 0, 1, 2];

  return (
    <section
      id="best-seller"
      className="mx-auto w-full max-w-[1280px] px-3 py-14 md:px-6 md:py-20"
    >
      <Reveal>
        <SectionHeading accent="Best" rest="Seller" />
      </Reveal>

      {/* Desktop & Tablet Carousel (Kartu tengah paling besar) */}
      <div
        className="relative mt-8 md:mt-10 select-none"
        onPointerDown={(e) => {
          dragStartX.current = e.clientX;
        }}
        onPointerUp={(e) => {
          if (dragStartX.current === null) return;
          const diff = e.clientX - dragStartX.current;
          dragStartX.current = null;
          if (Math.abs(diff) > 40) {
            if (diff < 0) handleNext();
            else handlePrev();
          }
        }}
      >
        {/* Mobile: horizontal swipe snap */}
        <div className="flex gap-3 overflow-x-auto snap-x snap-mandatory pb-2 no-scrollbar md:hidden">
          {bestSellerItems.map((item) => (
            <a
              key={item.id}
              href={item.linkTikTokShop}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative w-[74vw] shrink-0 snap-center overflow-hidden rounded-[28px] bg-surface p-4"
            >
              {item.diskon && (
                <span className="glass-chip absolute top-3.5 right-3.5 z-10 rounded-full px-2.5 py-1 text-[11px] font-semibold text-text-main">
                  {item.diskon}
                </span>
              )}
              <div className="relative aspect-[4/4.4] w-full overflow-hidden rounded-[20px] bg-white/60">
                <Image
                  src={item.gambar}
                  alt={item.nama}
                  fill
                  sizes="75vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-3.5 flex items-end justify-between gap-2">
                <div>
                  <h3 className="text-[15px] font-semibold text-text-main">
                    {item.nama}
                  </h3>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span className="text-sm font-semibold text-muted-pink">
                      {formatRupiah(item.harga)}
                    </span>
                    {item.hargaCoret && (
                      <span className="text-xs text-text-soft line-through">
                        {formatRupiah(item.hargaCoret)}
                      </span>
                    )}
                  </div>
                </div>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-muted-pink">
                  <ArrowUpRightIcon className="h-4 w-4" />
                </span>
              </div>
            </a>
          ))}
        </div>

        {/* Desktop: 5-slot bento carousel dengan kartu tengah aktif membesar */}
        <div className="hidden md:flex items-center justify-center gap-4 lg:gap-5">
          {visibleOffsets.map((offset) => {
            const idx = getWrappedIndex(offset);
            const item = bestSellerItems[idx];
            const isCenter = offset === 0;
            const isOuter = Math.abs(offset) === 2;

            if (isCenter) {
              return (
                <motion.a
                  key={`${item.id}-center`}
                  href={item.linkTikTokShop}
                  target="_blank"
                  rel="noopener noreferrer"
                  layout={!prefersReducedMotion}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="group relative z-10 flex w-[340px] lg:w-[370px] shrink-0 flex-col justify-between overflow-hidden rounded-[34px] bg-surface p-6 shadow-[0_18px_46px_rgba(202,63,130,0.14)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-pink"
                >
                  {item.diskon && (
                    <span className="glass-chip absolute top-5 right-5 z-10 rounded-full px-3 py-1 text-xs font-semibold text-text-main">
                      {item.diskon}
                    </span>
                  )}
                  <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-[24px] bg-white/70">
                    <Image
                      src={item.gambar}
                      alt={`${item.nama} - ${item.subjudul}`}
                      fill
                      sizes="370px"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="mt-5 flex items-end justify-between gap-3">
                    <div>
                      <p className="text-xs font-medium text-text-soft">
                        {item.subjudul}
                      </p>
                      <h3 className="mt-0.5 text-lg font-bold text-text-main">
                        {item.nama}
                      </h3>
                      <div className="mt-1.5 flex items-baseline gap-2.5">
                        <span className="text-base font-bold text-muted-pink">
                          {formatRupiah(item.harga)}
                        </span>
                        {item.hargaCoret && (
                          <span className="text-sm text-text-soft line-through">
                            {formatRupiah(item.hargaCoret)}
                          </span>
                        )}
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-muted-pink px-4 py-2 text-xs font-semibold text-white transition-transform duration-200 group-hover:scale-105">
                      <span>Beli</span>
                      <ArrowUpRightIcon className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </motion.a>
              );
            }

            return (
              <button
                key={`${item.id}-${offset}`}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Tampilkan ${item.nama}`}
                className={`group relative flex shrink-0 flex-col justify-between overflow-hidden rounded-[26px] bg-surface p-4 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-pink ${
                  isOuter
                    ? "hidden xl:flex w-[180px] opacity-80"
                    : "w-[205px] lg:w-[220px] opacity-95"
                }`}
              >
                {item.diskon && (
                  <span className="glass-chip absolute top-3 right-3 z-10 rounded-full px-2 py-0.5 text-[10px] font-semibold text-text-main">
                    {item.diskon}
                  </span>
                )}
                <div className="relative aspect-square w-full overflow-hidden rounded-[18px] bg-white/70">
                  <Image
                    src={item.gambar}
                    alt={item.nama}
                    fill
                    sizes="220px"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="mt-3">
                  <h3 className="truncate text-sm font-semibold text-text-main">
                    {item.nama}
                  </h3>
                  <div className="mt-0.5 flex items-baseline gap-1.5">
                    <span className="text-xs font-semibold text-muted-pink">
                      {formatRupiah(item.harga)}
                    </span>
                    {item.hargaCoret && (
                      <span className="text-[11px] text-text-soft line-through">
                        {formatRupiah(item.hargaCoret)}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Tombol Navigasi Carousel Desktop */}
        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Produk sebelumnya"
            className="hidden md:flex h-10 w-10 items-center justify-center rounded-full border border-muted-pink/25 bg-white text-text-main transition-colors hover:border-muted-pink hover:bg-pearl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-pink"
          >
            <ChevronLeftIcon className="h-4 w-4" />
          </button>

          <Link
            href="/koleksi"
            className="inline-flex min-w-[200px] items-center justify-center rounded-full border border-muted-pink/35 bg-white px-8 py-2.5 text-sm font-semibold text-muted-pink transition-all duration-200 hover:border-muted-pink hover:bg-pearl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-pink"
          >
            Lihat Semua
          </Link>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Produk berikutnya"
            className="hidden md:flex h-10 w-10 items-center justify-center rounded-full border border-muted-pink/25 bg-white text-text-main transition-colors hover:border-muted-pink hover:bg-pearl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-pink"
          >
            <ChevronRightIcon className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
