"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRightIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { PlayIcon } from "@heroicons/react/24/solid";
import { SITE_CONFIG } from "@/lib/config";
import { Reveal } from "@/components/ui/Reveal";

export function StoryVideo() {
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  return (
    <section className="mx-auto w-full max-w-[1280px] px-3 pt-4 md:px-6 md:pt-5">
      <div className="flex flex-col gap-3 md:flex-row md:items-stretch md:gap-5">
        {/* Kiri: Kartu video/foto potret dengan tombol "Putar Video" glass */}
        <Reveal className="mx-auto w-full max-w-[300px] shrink-0 md:mx-0 md:w-[260px] lg:w-[280px]">
          <div className="group relative aspect-[9/15] w-full overflow-hidden rounded-[28px] md:rounded-[36px] bg-surface">
            <Image
              src="/images/video1.webp"
              alt="Video lookbook cerita Loume Wear"
              fill
              unoptimized
              sizes="(max-width: 768px) 300px, 280px"
              className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />

            <button
              type="button"
              onClick={() => setVideoModalOpen(true)}
              className="glass-photo-overlay absolute bottom-4 left-4 right-4 inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <PlayIcon className="h-4 w-4 text-white" />
              <span>Putar Video</span>
            </button>
          </div>
        </Reveal>

        {/* Kanan: Kartu cerita brand dengan tombol Muted Pink */}
        <Reveal
          delay={0.08}
          className="flex flex-1 flex-col justify-center rounded-[28px] md:rounded-[36px] bg-surface p-7 md:p-10 lg:p-14"
        >
          <h2 className="text-[clamp(1.65rem,2.6vw,2.25rem)] font-bold tracking-[-0.02em] text-muted-pink">
            Cerita Kami
          </h2>
          <p className="mt-3 max-w-xl text-sm md:text-[15px] leading-relaxed text-text-soft">
            Berawal dari keinginan menghadirkan celana dan rok harian yang tidak
            pernah terasa berlebihan, Loume Wear merancang setiap koleksi
            dengan bahan yang jatuh lembut, jahitan rapi, dan potongan yang
            ramah untuk berbagai bentuk tubuh perempuan Indonesia.
          </p>
          <div className="mt-6">
            <Link
              href="/tentang"
              className="inline-flex items-center justify-center rounded-full bg-muted-pink px-7 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-pink focus-visible:ring-offset-2"
            >
              Baca Selengkapnya
            </Link>
          </div>
        </Reveal>
      </div>

      {/* Modal Preview Video Lookbook */}
      {videoModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Preview Video Lookbook Loume Wear"
          className="fixed inset-0 z-50 flex items-center justify-center bg-text-main/40 p-4 backdrop-blur-sm"
          onClick={() => setVideoModalOpen(false)}
        >
          <div
            className="relative w-full max-w-lg rounded-[32px] bg-white p-6 md:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setVideoModalOpen(false)}
              aria-label="Tutup modal video"
              className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-surface text-text-main hover:bg-pearl"
            >
              <XMarkIcon className="h-4 w-4" />
            </button>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-pink">
              Lookbook Preview
            </p>
            <h3 className="mt-1 text-xl font-bold text-text-main">
              Behind the Collection — Loume Wear
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-text-soft">
              Video lookbook penuh segera hadir. Sementara ini, kamu bisa
              melihat detail pemakaian dan styling harian langsung di akun resmi
              TikTok &amp; Instagram kami.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={SITE_CONFIG.tiktokShopUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-muted-pink px-5 py-2.5 text-sm font-semibold text-white hover:brightness-105"
              >
                <span>Lihat di TikTok Shop</span>
                <ArrowUpRightIcon className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-muted-pink/35 px-5 py-2.5 text-sm font-semibold text-muted-pink hover:bg-pearl"
              >
                <span>Instagram {SITE_CONFIG.brandHandle}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
