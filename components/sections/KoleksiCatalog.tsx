"use client";

import { useMemo, useState } from "react";
import { MagnifyingGlassIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { products, type ProductCategory } from "@/data/products";
import { SITE_CONFIG } from "@/lib/config";
import { ProductCard } from "@/components/ui/ProductCard";

type FilterCategory = "Semua" | ProductCategory;
type SortOption = "unggulan" | "termurah" | "termahal";

const CATEGORIES: FilterCategory[] = ["Semua", "Celana", "Rok", "Atasan"];

export function KoleksiCatalog() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>("Semua");
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("unggulan");

  const categoryCounts = useMemo(() => {
    const counts: Record<FilterCategory, number> = {
      Semua: products.length,
      Celana: 0,
      Rok: 0,
      Atasan: 0,
    };
    for (const item of products) {
      counts[item.kategori] += 1;
    }
    return counts;
  }, []);

  const filteredProducts = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    const matches = products.filter((item) => {
      const matchCategory =
        activeCategory === "Semua" || item.kategori === activeCategory;
      const matchQuery =
        normalized.length === 0 ||
        item.nama.toLowerCase().includes(normalized) ||
        item.subjudul.toLowerCase().includes(normalized) ||
        item.kategori.toLowerCase().includes(normalized);
      return matchCategory && matchQuery;
    });

    if (sortBy === "termurah") {
      return [...matches].sort((a, b) => a.harga - b.harga);
    }
    if (sortBy === "termahal") {
      return [...matches].sort((a, b) => b.harga - a.harga);
    }
    return matches;
  }, [activeCategory, query, sortBy]);

  const hasActiveFilter =
    activeCategory !== "Semua" || query.trim().length > 0 || sortBy !== "unggulan";

  const resetFilters = () => {
    setActiveCategory("Semua");
    setQuery("");
    setSortBy("unggulan");
  };

  return (
    <div className="mx-auto w-full max-w-[1280px] px-4 pt-10 pb-16 md:px-6 md:pt-14 md:pb-24">
      {/* Header halaman */}
      <header className="flex flex-col gap-3 border-b border-muted-pink/15 pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-text-main">
            <span className="font-accent font-normal text-muted-pink">
              Koleksi
            </span>{" "}
            Loume Wear
          </h1>
          <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-text-soft md:text-[15px]">
            Pilih celana, rok, dan atasan harian dengan potongan rapi dan warna
            yang mudah dipadukan. Semua tautan produk mengarah langsung ke
            TikTok Shop resmi kami.
          </p>
        </div>

        <p className="shrink-0 text-sm font-medium text-text-soft">
          Menampilkan {filteredProducts.length} dari {products.length} produk
        </p>
      </header>

      {/* Bar filter kategori, pencarian, dan urutan */}
      <div className="mt-7 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="group"
          aria-label="Filter kategori produk"
          className="flex flex-wrap items-center gap-2"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(category)}
                className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-5 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-pink focus-visible:ring-offset-2 ${
                  isActive
                    ? "bg-muted-pink text-white"
                    : "bg-surface text-text-main hover:bg-pearl hover:text-muted-pink"
                }`}
              >
                <span>{category}</span>
                <span
                  className={`text-xs ${
                    isActive ? "text-white/85" : "text-text-soft"
                  }`}
                >
                  ({categoryCounts[category]})
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <div className="relative flex-1 sm:w-64">
            <label htmlFor="koleksi-search" className="sr-only">
              Cari produk
            </label>
            <MagnifyingGlassIcon
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-text-soft"
            />
            <input
              id="koleksi-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari celana, rok, atasan..."
              className="min-h-[44px] w-full rounded-full border border-muted-pink/20 bg-white pr-10 pl-10 text-sm text-text-main placeholder:text-text-soft focus:border-muted-pink focus:outline-none focus:ring-2 focus:ring-muted-pink/30"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Hapus kata kunci pencarian"
                className="absolute top-1/2 right-1.5 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-text-soft hover:bg-surface hover:text-text-main focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-pink"
              >
                <XMarkIcon aria-hidden="true" className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="shrink-0">
            <label htmlFor="koleksi-sort" className="sr-only">
              Urutkan produk
            </label>
            <select
              id="koleksi-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="min-h-[44px] w-full rounded-full border border-muted-pink/20 bg-white px-4 text-sm font-medium text-text-main focus:border-muted-pink focus:outline-none focus:ring-2 focus:ring-muted-pink/30 sm:w-auto"
            >
              <option value="unggulan">Urutkan: Unggulan</option>
              <option value="termurah">Harga Terendah</option>
              <option value="termahal">Harga Tertinggi</option>
            </select>
          </div>
        </div>
      </div>

      {/* Grid produk atau empty state */}
      {filteredProducts.length > 0 ? (
        <section
          aria-label="Daftar produk Loume Wear"
          className="mt-8 grid grid-cols-2 gap-3.5 md:grid-cols-3 md:gap-5 lg:grid-cols-4"
        >
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              compact
              className="h-full"
            />
          ))}
        </section>
      ) : (
        <div className="mt-10 rounded-[28px] bg-surface px-6 py-16 text-center">
          <h2 className="text-lg font-semibold text-text-main">
            Produk tidak ditemukan
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-text-soft">
            Tidak ada produk pada kategori{" "}
            <strong className="font-semibold text-text-main">
              {activeCategory}
            </strong>
            {query.trim() ? ` dengan kata kunci "${query.trim()}"` : ""}. Coba
            ubah filter atau lihat semua koleksi.
          </p>
          {hasActiveFilter && (
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-full bg-muted-pink px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-pink focus-visible:ring-offset-2"
            >
              Reset Filter
            </button>
          )}
        </div>
      )}

      {/* Bantuan pilih ukuran via WhatsApp */}
      <aside className="mt-14 flex flex-col items-start justify-between gap-5 rounded-[28px] bg-surface p-7 md:mt-20 md:flex-row md:items-center md:p-10">
        <div>
          <h2 className="text-xl font-semibold tracking-[-0.015em] text-text-main md:text-2xl">
            Bingung memilih ukuran atau warna?
          </h2>
          <p className="mt-1.5 max-w-lg text-sm leading-relaxed text-text-soft">
            Tanyakan detail lingkar pinggang, panjang celana, atau stok warna
            langsung lewat WhatsApp kami di {SITE_CONFIG.whatsapp}.
          </p>
        </div>
        <a
          href={`${SITE_CONFIG.whatsappUrl}?text=${encodeURIComponent(
            "Halo Loume Wear, saya ingin bertanya soal ukuran dan stok koleksi."
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-full bg-muted-pink px-7 py-3 text-sm font-semibold text-white transition-colors hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-pink focus-visible:ring-offset-2"
        >
          Chat WhatsApp
        </a>
      </aside>
    </div>
  );
}
