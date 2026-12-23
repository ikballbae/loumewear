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
              src="/images/video1-poster.jpg"
              alt="Video lookbook cerita Loume Wear"
              fill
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
            className="relative w-full max-w-sm rounded-[32px] bg-white p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setVideoModalOpen(false)}
              aria-label="Tutup modal video"
              className="absolute top-6 right-6 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-text-main shadow-sm backdrop-blur-sm hover:bg-pearl"
            >
              <XMarkIcon className="h-4 w-4" />
            </button>
            <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[24px] bg-surface">
              <Image
                src="/images/video1.webp"
                alt="Video lookbook cerita Loume Wear"
                fill
                unoptimized
                sizes="360px"
                className="object-cover"
              />
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 px-1">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-pink">
                  Cerita Loume
                </p>
                <p className="text-sm font-bold text-text-main">
                  Behind the Collection
                </p>
              </div>
              <a
                href={SITE_CONFIG.tiktokShopUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full bg-muted-pink px-4 py-2 text-xs font-semibold text-white hover:brightness-105"
              >
                <span>TikTok Shop</span>
                <ArrowUpRightIcon className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
