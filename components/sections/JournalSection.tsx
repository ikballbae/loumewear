import Image from "next/image";
import Link from "next/link";
import { ChevronRightIcon } from "@heroicons/react/24/outline";
import { journalArticles } from "@/data/journal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function JournalSection() {
  const [featured, second, third] = journalArticles;

  return (
    <section
      id="journal"
      className="mx-auto w-full max-w-[1280px] px-3 pb-14 md:px-6 md:pb-20"
    >
      <Reveal>
        <SectionHeading accent="Loume" rest="Journal" />
      </Reveal>

      <div className="mt-8 md:mt-10 flex flex-col gap-3 md:gap-5">
        {/* Baris Atas: Kartu besar bergambar */}
        <Reveal>
          <article className="grid grid-cols-1 gap-3 md:gap-5 lg:grid-cols-12">
            <div className="group relative aspect-[16/10] lg:aspect-auto lg:min-h-[330px] overflow-hidden rounded-[28px] md:rounded-[34px] bg-pearl lg:col-span-7">
              <Image
                src={featured.gambar ?? "/images/look1.jpeg"}
                alt={featured.judul}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </div>

            <div className="flex flex-col justify-between rounded-[28px] md:rounded-[34px] bg-surface p-6 md:p-8 lg:col-span-5">
              <div>
                <span className="inline-block rounded-full bg-muted-pink px-3.5 py-1 text-xs font-semibold text-white">
                  {featured.kategori}
                </span>
                <h3 className="mt-4 text-xl md:text-2xl font-bold leading-snug text-text-main">
                  {featured.judul}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-text-soft">
                  {featured.ringkasan}
                </p>
              </div>

              <div className="mt-6 flex justify-end">
                <Link
                  href={`/journal#${featured.id}`}
                  aria-label={`Baca artikel ${featured.judul}`}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-muted-pink text-white transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-pink focus-visible:ring-offset-2"
                >
                  <ChevronRightIcon className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </article>
        </Reveal>

        {/* Baris Bawah: Dua kartu teks (Pearl dan Pink Pearl) */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-5">
          {/* Kartu Pearl */}
          <Reveal delay={0.06}>
            <article className="bg-pearl-gradient flex h-full flex-col justify-between rounded-[28px] md:rounded-[34px] p-6 md:p-8">
              <div>
                <span className="inline-block rounded-full bg-muted-pink px-3.5 py-1 text-xs font-semibold text-white">
                  {second.kategori}
                </span>
                <h3 className="mt-4 text-lg md:text-xl font-bold leading-snug text-text-main">
                  {second.judul}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-text-soft">
                  {second.ringkasan}
                </p>
              </div>

              <div className="mt-6 flex justify-end">
                <Link
                  href={`/journal#${second.id}`}
                  aria-label={`Baca artikel ${second.judul}`}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-muted-pink text-white transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-pink focus-visible:ring-offset-2"
                >
                  <ChevronRightIcon className="h-4 w-4" />
                </Link>
              </div>
            </article>
          </Reveal>

          {/* Kartu Pink Pearl */}
          <Reveal delay={0.12}>
            <article className="bg-pink-pearl-gradient flex h-full flex-col justify-between rounded-[28px] md:rounded-[34px] p-6 md:p-8">
              <div>
                <span className="inline-block rounded-full bg-muted-pink px-3.5 py-1 text-xs font-semibold text-white">
                  {third.kategori}
                </span>
                <h3 className="mt-4 text-lg md:text-xl font-bold leading-snug text-white">
                  {third.judul}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/95">
                  {third.ringkasan}
                </p>
              </div>

              <div className="mt-6 flex justify-end">
                <Link
                  href={`/journal#${third.id}`}
                  aria-label={`Baca artikel ${third.judul}`}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-muted-pink transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-pink-pearl"
                >
                  <ChevronRightIcon className="h-4 w-4" />
                </Link>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
