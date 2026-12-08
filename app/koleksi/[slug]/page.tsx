import { Suspense } from "react";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { products } from "@/data/products";

export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

async function KoleksiSlugContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return (
    <h1 className="mt-4 text-[clamp(1.75rem,3vw,2.5rem)] font-semibold text-text-main">
      Detail Produk: <span className="text-muted-pink">{slug}</span>
    </h1>
  );
}

export default function KoleksiDetailPlaceholderPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <>
      <Navbar />
      <main className="mx-auto flex w-full max-w-[1280px] flex-1 flex-col items-center justify-center px-4 py-24 text-center md:px-6">
        <span className="rounded-full bg-pearl px-4 py-1.5 text-xs font-semibold text-muted-pink">
          Segera Hadir — Tahap 2
        </span>
        <Suspense
          fallback={
            <h1 className="mt-4 text-[clamp(1.75rem,3vw,2.5rem)] font-semibold text-text-main">
              Detail Produk
            </h1>
          }
        >
          <KoleksiSlugContent params={params} />
        </Suspense>
        <p className="mt-3 max-w-md text-sm text-text-soft">
          Halaman detail produk sedang disiapkan untuk tahap berikutnya.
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
