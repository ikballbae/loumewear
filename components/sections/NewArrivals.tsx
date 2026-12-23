import Image from "next/image";
import { formatRupiah, products } from "@/data/products";
import { ProductCard } from "@/components/ui/ProductCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const featuredNewArrival =
  products.find((p) => p.id === "dea-pants") ?? products[2]; // Dea Pants

const gridProducts = products
  .filter((p) => p.isNewArrival && p.id !== featuredNewArrival.id)
  .slice(0, 4);

export function NewArrivals() {
  return (
    <section
      id="new-arrivals"
      className="mx-auto w-full max-w-[1280px] px-3 py-14 md:px-6 md:py-20"
    >
      <Reveal>
        <SectionHeading accent="New" rest="Arrivals" />
      </Reveal>

      <div className="mt-8 md:mt-10 grid grid-cols-1 gap-3 md:gap-5 lg:grid-cols-12">
        {/* Kiri: Grid 2x2 kartu produk */}
        <div className="grid grid-cols-2 gap-3 md:gap-5 lg:col-span-6">
          {gridProducts.map((product, idx) => (
            <Reveal key={product.id} delay={idx * 0.05}>
              <ProductCard product={product} compact className="h-full" />
            </Reveal>
          ))}
        </div>

        {/* Kanan: Satu kartu foto tinggi dengan kartu glass overlay */}
        <Reveal delay={0.12} className="lg:col-span-6">
          <a
            href={featuredNewArrival.linkTikTokShop}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Beli ${featuredNewArrival.nama} di TikTok Shop`}
            className="group relative block h-[420px] sm:h-[480px] lg:h-full lg:min-h-[540px] w-full overflow-hidden rounded-[28px] md:rounded-[36px] bg-pearl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-pink focus-visible:ring-offset-2"
          >
            <Image
              src={featuredNewArrival.gambar}
              alt={`${featuredNewArrival.nama} - ${featuredNewArrival.subjudul}`}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />

            <div className="glass-photo-overlay absolute bottom-4 left-4 right-4 sm:right-auto sm:min-w-[240px] rounded-[24px] p-4 md:p-5 transition-transform duration-300 group-hover:-translate-y-0.5">
              <div className="flex items-center justify-between gap-3">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-white/85">
                  {featuredNewArrival.subjudul}
                </span>
                {featuredNewArrival.diskon && (
                  <span className="rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-bold text-muted-pink">
                    {featuredNewArrival.diskon}
                  </span>
                )}
              </div>
              <p className="mt-1.5 text-lg font-bold text-white">
                {featuredNewArrival.nama}
              </p>
              <div className="mt-0.5 flex items-baseline gap-2">
                <span className="text-sm font-semibold text-white">
                  {formatRupiah(featuredNewArrival.harga)}
                </span>
                {featuredNewArrival.hargaCoret && (
                  <span className="text-xs text-white/75 line-through">
                    {formatRupiah(featuredNewArrival.hargaCoret)}
                  </span>
                )}
              </div>
            </div>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
