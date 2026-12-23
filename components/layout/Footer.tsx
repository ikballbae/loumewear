import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/config";

export function Footer() {
  return (
    <footer className="mx-auto w-full max-w-[1280px] px-3 pt-4 pb-6 md:px-6 md:pt-5 md:pb-10">
      <div className="bg-pink-pearl-gradient relative overflow-hidden rounded-[28px] p-6 sm:rounded-[36px] sm:p-7 md:p-10 lg:p-12">
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4 sm:gap-8">
          {/* Kolom 1: Shop */}
          <div className="min-w-0">
            <h3 className="text-base font-semibold text-white sm:text-lg">Shop</h3>
            <ul className="mt-3.5 space-y-2 text-sm text-white/90">
              <li>
                <Link href="/koleksi" className="hover:text-white hover:underline">
                  Semua Koleksi
                </Link>
              </li>
              <li>
                <Link href="/koleksi" className="hover:text-white hover:underline">
                  Celana Wanita
                </Link>
              </li>
              <li>
                <Link href="/koleksi" className="hover:text-white hover:underline">
                  Rok Wanita
                </Link>
              </li>
              <li>
                <Link href="/koleksi" className="hover:text-white hover:underline">
                  Kemeja &amp; Atasan
                </Link>
              </li>
            </ul>
          </div>

          {/* Kolom 2: Tentang Loume */}
          <div className="min-w-0">
            <h3 className="text-base font-semibold text-white sm:text-lg">Tentang Loume</h3>
            <ul className="mt-3.5 space-y-2 text-sm text-white/90">
              <li>
                <Link href="/tentang" className="hover:text-white hover:underline">
                  Cerita Kami
                </Link>
              </li>
              <li>
                <Link href="/journal" className="hover:text-white hover:underline">
                  Loume Journal
                </Link>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.tiktokShopUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white hover:underline"
                >
                  Belanja di TikTok Shop
                </a>
              </li>
            </ul>
          </div>

          {/* Kolom 3: Social */}
          <div className="min-w-0">
            <h3 className="text-base font-semibold text-white sm:text-lg">Social</h3>
            <ul className="mt-3.5 space-y-2 text-sm text-white/90">
              <li>
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white hover:underline"
                >
                  Instagram ({SITE_CONFIG.brandHandle})
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.tiktokShopUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white hover:underline"
                >
                  TikTok Shop
                </a>
              </li>
            </ul>
          </div>

          {/* Kolom 4: Kontak */}
          <div className="min-w-0">
            <h3 className="text-base font-semibold text-white sm:text-lg">Kontak</h3>
            <ul className="mt-3.5 space-y-2 text-sm text-white/90">
              <li>
                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="break-words hover:text-white hover:underline"
                >
                  {SITE_CONFIG.whatsapp}
                </a>
              </li>
              <li>{SITE_CONFIG.location}</li>
            </ul>
          </div>
        </div>

        {/* Bottom row: copyright + wordmark raksasa putih di pojok kanan bawah */}
        <div className="mt-10 flex flex-col-reverse items-start justify-between gap-4 sm:flex-row sm:items-end">
          <p className="text-xs font-medium text-white/85">
            &copy; 2026 {SITE_CONFIG.brandName}. All rights reserved.
          </p>
          <div className="self-end select-none">
            <Image
              src="/loumewear_logo.png"
              alt="Loume Wear"
              width={835}
              height={129}
              className="h-9 w-auto sm:h-11 md:h-14 brightness-0 invert"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
