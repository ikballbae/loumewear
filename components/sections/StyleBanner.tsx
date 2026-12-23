import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";

export function StyleBanner() {
  return (
    <section className="mx-auto w-full max-w-[1280px] px-3 md:px-6">
      <Reveal>
        <div className="bg-pink-pearl-gradient grid grid-cols-1 items-end gap-6 overflow-hidden rounded-[28px] md:rounded-[36px] p-6 md:p-8 lg:grid-cols-12 lg:p-10">
          {/* Teks kiri bawah */}
          <div className="lg:col-span-6 lg:pb-2">
            <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15] tracking-[-0.02em] font-semibold text-white">
              Temukan <span className="font-accent font-normal">Gaya</span>{" "}
              Terbaikmu
            </h2>
            <p className="mt-3 max-w-md text-sm md:text-[15px] leading-relaxed text-white/95">
              Dari siluet wide leg yang santai hingga rok midi yang manis,
              setiap potongan Loume dirancang agar kamu bebas berekspresi dengan
              warna-warna lembut yang tak lekang waktu.
            </p>
          </div>

          {/* Dua foto membulat di kanan */}
          <div className="grid grid-cols-12 gap-3 md:gap-4 lg:col-span-6">
            <div className="group relative col-span-5 aspect-[3/4] overflow-hidden rounded-[22px] md:rounded-[28px] bg-white/40">
              <Image
                src="/images/look1.jpeg"
                alt="Inspirasi gaya kerja dan santai Loume Wear"
                fill
                sizes="(max-width: 1024px) 40vw, 20vw"
                className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />
            </div>
            <div className="group relative col-span-7 aspect-[4/3.6] overflow-hidden rounded-[22px] md:rounded-[28px] bg-white/40">
              <Image
                src="/images/look2.jpeg"
                alt="Palet warna lembut koleksi Loume Wear"
                fill
                sizes="(max-width: 1024px) 55vw, 28vw"
                className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
