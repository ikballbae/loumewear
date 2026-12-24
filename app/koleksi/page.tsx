import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { KoleksiCatalog } from "@/components/sections/KoleksiCatalog";

export const metadata: Metadata = {
  title: "Koleksi",
  description:
    "Jelajahi seluruh koleksi celana, rok, dan atasan harian Loume Wear dengan filter kategori dan pencarian produk.",
};

export default function KoleksiPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <KoleksiCatalog />
      </main>
      <Footer />
    </>
  );
}
