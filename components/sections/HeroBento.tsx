import Image from "next/image";
import { SITE_CONFIG } from "@/lib/config";
import { formatRupiah, products } from "@/data/products";
import { Reveal } from "@/components/ui/Reveal";

export function HeroBento() {
  const featuredHeroProduct =
    products.find((p) => p.id === "dea-pants") ?? products[2]; // Dea Pants

  return (
    <section
      id="beranda"
      className="mx-auto w-full max-w-[1280px] px-3 pt-7 md:px-6 md:pt-7"
    >
      <div className="grid grid-cols-1 gap-3 md:gap-5 lg:grid-cols-12">
        {/* Kiri: Kartu foto model besar dengan kartu glass kecil di sudut bawah */}
        <Reveal className="lg:col-span-6">
          <a
            href={featuredHeroProduct.linkTikTokShop}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Lihat ${featuredHeroProduct.nama} di TikTok Shop`}
            className="group relative block h-[430px] sm:h-[490px] lg:h-[560px] w-full overflow-hidden rounded-[28px] md:rounded-[36px] bg-pearl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-pink focus-visible:ring-offset-2"
          >
            <Image
              src="/images/hero-dea.jpeg"
              alt="Model mengenakan Dea Pants koleksi Loume Wear"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />

            {/* Kartu Glass Kecil di Sudut Bawah */}
            <div className="glass-photo-overlay absolute bottom-4 left-4 right-4 sm:right-auto sm:min-w-[230px] rounded-[22px] p-4 transition-transform duration-300 group-hover:-translate-y-0.5">
              <div className="flex items-center justify-between gap-3">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-white/85">
                  Daily Favorite
                </span>
                {featuredHeroProduct.diskon && (
                  <span className="rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-bold text-muted-pink">
                    {featuredHeroProduct.diskon}
                  </span>
                )}
              </div>
              <p className="mt-1.5 text-base font-bold text-white">
                {featuredHeroProduct.nama}
              </p>
              <div className="mt-0.5 flex items-baseline gap-2">
                <span className="text-sm font-semibold text-white">
                  {formatRupiah(featuredHeroProduct.harga)}
                </span>
                {featuredHeroProduct.hargaCoret && (
                  <span className="text-xs text-white/75 line-through">
                    {formatRupiah(featuredHeroProduct.hargaCoret)}
                  </span>
                )}
              </div>
            </div>
          </a>
        </Reveal>

        {/* Kanan: Atas kartu Pink Pearl + Bawah dua kartu foto kecil */}
        <div className="flex flex-col gap-3 md:gap-5 lg:col-span-6">
          {/* Kanan Atas: Kartu Pink Pearl */}
          <Reveal
            delay={0.08}
            className="bg-pink-pearl-gradient flex flex-1 flex-col items-center justify-center rounded-[28px] md:rounded-[36px] px-6 py-10 text-center md:px-10 md:py-12"
          >
            <h1 className="text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.12] tracking-[-0.02em] font-semibold text-white">
              <span className="font-accent font-normal">Effortless</span> Daily
              Wear
            </h1>
            <p className="mt-3 max-w-md text-sm md:text-[15px] leading-relaxed text-white/95">
              {SITE_CONFIG.description}
            </p>
            <a
              href={SITE_CONFIG.tiktokShopUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center justify-center rounded-full bg-white px-8 py-3 text-base font-semibold text-muted-pink shadow-[0_8px_24px_rgba(59,42,51,0.08)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-pearl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-pink-pearl"
            >
              Belanja Sekarang
            </a>
          </Reveal>

          {/* Kanan Bawah: Dua kartu foto kecil */}
          <div className="grid grid-cols-2 gap-3 md:gap-5">
            <Reveal delay={0.14}>
              <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-[24px] md:rounded-[32px] bg-surface">
                <Image
                  src="/images/hero-fabric2.jpeg"
                  alt="Detail tekstur kain lembut Loume Wear"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-[24px] md:rounded-[32px] bg-surface">
                <Image
                  src="/images/hero-flat2.jpg"
                  alt="Flat lay koleksi celana dan rok harian Loume Wear"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
