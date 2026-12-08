import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";

export function KenaliLoume() {
  return (
    <section
      id="kenali-loume"
      className="mx-auto w-full max-w-[1280px] px-3 md:px-6"
    >
      <div className="grid grid-cols-1 gap-3 md:gap-5 lg:grid-cols-12 lg:items-end">
        {/* Foto kecil kiri */}
        <Reveal className="lg:col-span-3 lg:self-start">
          <div className="group relative aspect-[4/4.5] w-full overflow-hidden rounded-[28px] bg-surface">
            <Image
              src="/images/about-small.jpeg"
              alt="Siluet feminin harian Loume Wear"
              fill
              sizes="(max-width: 1024px) 100vw, 25vw"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            />
          </div>
        </Reveal>

        {/* Kartu teks tengah */}
        <Reveal
          delay={0.08}
          className="flex flex-col justify-end rounded-[28px] md:rounded-[34px] bg-surface p-7 md:p-9 lg:col-span-4 lg:min-h-[360px]"
        >
          <h2 className="text-[clamp(1.75rem,2.6vw,2.25rem)] font-bold leading-[1.15] tracking-[-0.02em] text-muted-pink">
            Kenali
            <br />
            Loume
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-text-soft">
            Loume Wear hadir dengan potongan celana, rok, dan kemeja yang
            dirancang untuk menemani rutinitas harianmu—lembut di kulit, rapi
            dipandang, dan mudah dipadukan dari pagi hingga malam.
          </p>
          <div className="mt-6">
            <Link
              href="/tentang"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-muted-pink/40 bg-white px-6 py-2.5 text-sm font-semibold text-muted-pink transition-all duration-200 hover:border-muted-pink hover:bg-pearl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-pink"
            >
              Jelajahi Cerita Kami
            </Link>
          </div>
        </Reveal>

        {/* Foto besar kanan */}
        <Reveal delay={0.14} className="lg:col-span-5">
          <div className="group relative aspect-[4/3.6] w-full overflow-hidden rounded-[28px] md:rounded-[36px] bg-pearl">
            <Image
              src="/images/effortless-loume.jpeg"
              alt="Koleksi daily wear Loume Wear"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
