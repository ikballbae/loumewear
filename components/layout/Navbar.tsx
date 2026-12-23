"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRightIcon,
  Bars3Icon,
  MagnifyingGlassIcon,
  ShoppingBagIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { SITE_CONFIG } from "@/lib/config";
import { products, formatRupiah } from "@/data/products";

const navLinks = [
  { label: "Beranda", href: "/" },
  { label: "Koleksi", href: "/koleksi" },
  { label: "Tentang", href: "/tentang" },
  { label: "Journal", href: "/journal" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products.slice(0, 4);
    return products.filter(
      (p) =>
        p.nama.toLowerCase().includes(q) ||
        p.subjudul.toLowerCase().includes(q) ||
        p.kategori.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <header className="sticky top-3 z-50 mx-auto w-full max-w-[1280px] px-3 md:px-6">
      <nav
        aria-label="Navigasi utama"
        className="glass-surface flex items-center justify-between rounded-full px-4 py-1.5 md:px-7 md:py-2"
      >
        {/* Logo */}
        <Link
          href="/"
          aria-label="Beranda Loume Wear"
          className="flex shrink-0 items-center rounded-full px-1 transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-pink"
        >
          <Image
            src="/loumewear_logo.png"
            alt="Loume Wear"
            width={835}
            height={129}
            priority
            className="h-5 w-auto md:h-6"
          />
        </Link>

        {/* Menu Tengah (Desktop) */}
        <ul className="hidden md:flex items-center gap-7">
          {navLinks.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`text-sm font-medium transition-colors rounded-full px-2 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-pink ${
                    isActive
                      ? "bg-white text-muted-pink font-semibold shadow-sm ring-1 ring-muted-pink/25"
                      : "text-muted-pink/90 hover:bg-pearl/70 hover:text-muted-pink"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Aksi Kanan */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setSearchOpen((prev) => !prev);
              setMobileOpen(false);
            }}
            aria-label="Cari produk"
            aria-expanded={searchOpen}
            className="flex h-11 w-11 items-center justify-center rounded-full text-muted-pink transition-colors hover:bg-pearl/80 hover:text-muted-pink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-pink"
          >
            <MagnifyingGlassIcon className="pointer-events-none h-[18px] w-[18px]" />
          </button>

          <a
            href={SITE_CONFIG.tiktokShopUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-muted-pink px-4 py-2 text-sm font-semibold text-white transition-all hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-pink focus-visible:ring-offset-2"
          >
            <ShoppingBagIcon className="pointer-events-none h-4 w-4" />
            <span>Shop</span>
          </a>

          <button
            type="button"
            onClick={() => {
              setMobileOpen((prev) => !prev);
              setSearchOpen(false);
            }}
            aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={mobileOpen}
            className="flex h-11 w-11 items-center justify-center rounded-full text-muted-pink transition-colors hover:bg-pearl/80 md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-pink"
          >
            {mobileOpen ? (
              <XMarkIcon className="pointer-events-none h-5 w-5" />
            ) : (
              <Bars3Icon className="pointer-events-none h-5 w-5" />
            )}
          </button>
        </div>
      </nav>

      {/* Dropdown Menu Mobile */}
      {mobileOpen && (
        <div className="absolute left-3 right-3 top-full mt-2 rounded-[28px] border border-muted-pink/15 bg-[#fff9fb] p-5 shadow-[0_16px_40px_rgba(80,40,60,0.18)] md:hidden">
          <ul className="flex flex-col gap-2">
            {navLinks.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex min-h-11 items-center rounded-full px-4 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-pink ${
                      isActive
                        ? "bg-white text-muted-pink font-semibold shadow-sm ring-1 ring-muted-pink/25"
                        : "text-muted-pink/90 hover:bg-pearl/70 hover:text-muted-pink"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 border-t border-muted-pink/15 pt-3">
            <a
              href={SITE_CONFIG.tiktokShopUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-muted-pink px-5 py-3 text-sm font-semibold text-white"
            >
              <ShoppingBagIcon className="pointer-events-none h-4 w-4" />
              <span>Belanja di TikTok Shop</span>
            </a>
          </div>
        </div>
      )}

      {/* Panel Pencarian Glass */}
      {searchOpen && (
        <div className="glass-surface absolute left-3 right-3 top-full mt-2 rounded-[28px] p-4 md:left-6 md:right-6 md:p-5">
          <div className="flex items-center gap-2 rounded-full bg-white/85 px-4 py-2.5 border border-white">
            <MagnifyingGlassIcon className="pointer-events-none h-4 w-4 shrink-0 text-text-soft" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari celana, rok, atau kemeja..."
              autoFocus
              className="w-full bg-transparent text-sm text-text-main placeholder:text-text-soft focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="text-xs font-medium text-text-soft hover:text-text-main"
              >
                Reset
              </button>
            )}
          </div>

          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((item) => (
                <a
                  key={item.id}
                  href={item.linkTikTokShop}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-2xl bg-white/75 px-4 py-2.5 transition-colors hover:bg-pearl/70"
                >
                  <div>
                    <p className="text-sm font-semibold text-text-main">
                      {item.nama}
                    </p>
                    <p className="text-xs text-text-soft">
                      {item.subjudul} · {formatRupiah(item.harga)}
                    </p>
                  </div>
                  <ArrowUpRightIcon className="pointer-events-none h-4 w-4 shrink-0 text-muted-pink" />
                </a>
              ))
            ) : (
              <p className="col-span-full py-3 text-center text-sm text-text-soft">
                Produk tidak ditemukan. Coba kata kunci seperti &ldquo;Pants&rdquo; atau &ldquo;Skirt&rdquo;.
              </p>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
