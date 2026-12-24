import { Reveal } from "@/components/ui/Reveal";

export function BrandStatement() {
  return (
    <section className="mx-auto w-full max-w-[1280px] px-4 py-12 md:px-6 md:py-16">
      <Reveal>
        <p className="max-w-4xl text-[clamp(1.375rem,2.5vw,2.125rem)] leading-[1.42] tracking-[-0.015em] font-medium text-text-soft">
          <span className="font-accent text-muted-pink">Loume</span> membuat celana, rok, dan atasan harian yang ringan, nyaman dipakai, dan mudah dipadukan untuk aktivitasmu dari pagi sampai malam.
        </p>
      </Reveal>
    </section>
  );
}
