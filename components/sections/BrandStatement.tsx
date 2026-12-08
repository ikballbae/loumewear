import { Reveal } from "@/components/ui/Reveal";

export function BrandStatement() {
  return (
    <section className="mx-auto w-full max-w-[1280px] px-4 py-12 md:px-6 md:py-16">
      <Reveal>
        <p className="max-w-4xl text-[clamp(1.375rem,2.5vw,2.125rem)] leading-[1.42] tracking-[-0.015em] font-medium text-text-soft">
          <span className="font-accent text-muted-pink">Loume</span> bukan cuma soal daily wear, tapi ruang kecil buat setiap perempuan merasa nyaman, tenang, dan percaya diri lewat potongan celana, rok, dan atasan yang ringan serta timeless.
        </p>
      </Reveal>
    </section>
  );
}
