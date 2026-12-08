import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function KoleksiPlaceholderPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto flex w-full max-w-[1280px] flex-1 flex-col items-center justify-center px-4 py-24 text-center md:px-6">
        <span className="rounded-full bg-pearl px-4 py-1.5 text-xs font-semibold text-muted-pink">
          Segera Hadir — Tahap 2
        </span>
        <h1 className="mt-4 text-[clamp(1.75rem,3vw,2.5rem)] font-semibold text-text-main">
          <span className="font-accent font-normal text-muted-pink">Koleksi</span>{" "}
          Loume Wear
        </h1>
        <p className="mt-3 max-w-md text-sm text-text-soft">
          Halaman katalog lengkap dengan filter kategori sedang disiapkan.
          Sementara ini, kamu dapat melihat produk unggulan kami di Beranda.
        </p>
        <Link
          href="/"
          className="mt-7 rounded-full bg-muted-pink px-7 py-3 text-sm font-semibold text-white transition-all hover:brightness-105"
        >
          Kembali ke Beranda
        </Link>
      </main>
      <Footer />
    </>
  );
}
