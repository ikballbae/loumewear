import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { JournalList } from "@/components/sections/JournalList";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Tips styling harian, panduan memilih potongan highwaist yang nyaman, dan cara menata isi lemari dari Loume Wear.",
};

export default function JournalPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <JournalList />
      </main>
      <Footer />
    </>
  );
}
