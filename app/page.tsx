import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroBento } from "@/components/sections/HeroBento";
import { BrandStatement } from "@/components/sections/BrandStatement";
import { KenaliLoume } from "@/components/sections/KenaliLoume";
import { BestSeller } from "@/components/sections/BestSeller";
import { StyleBanner } from "@/components/sections/StyleBanner";
import { StoryVideo } from "@/components/sections/StoryVideo";
import { NewArrivals } from "@/components/sections/NewArrivals";
import { JournalSection } from "@/components/sections/JournalSection";
import { Newsletter } from "@/components/sections/Newsletter";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <HeroBento />
        <BrandStatement />
        <KenaliLoume />
        <BestSeller />
        <StyleBanner />
        <StoryVideo />
        <NewArrivals />
        <JournalSection />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
