import type { Metadata } from "next";
import { Manrope, Libre_Baskerville } from "next/font/google";
import { SITE_CONFIG } from "@/lib/config";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const libreBaskerville = Libre_Baskerville({
  variable: "--font-baskerville",
  subsets: ["latin"],
  weight: ["400"],
  style: ["italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE_CONFIG.brandName} — ${SITE_CONFIG.tagline}`,
    template: `%s | ${SITE_CONFIG.brandName}`,
  },
  description:
    "Loume Wear menghadirkan koleksi celana, rok, dan kemeja wanita dengan potongan bersih, lembut, dan timeless untuk gaya harian yang effortless.",
  keywords: [
    "Loume Wear",
    "celana wanita highwaist",
    "rok midi wanita",
    "daily wear wanita",
    "wide leg pants",
    "culotte wanita",
  ],
  openGraph: {
    title: `${SITE_CONFIG.brandName} — ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.description,
    type: "website",
    locale: "id_ID",
    siteName: SITE_CONFIG.brandName,
  },
  other: {
    google: "notranslate",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      translate="no"
      className={`${manrope.variable} ${libreBaskerville.variable} h-full antialiased`}
    >
      <body className="relative min-h-full flex flex-col bg-bg text-text-main selection:bg-pink-pearl/40 selection:text-text-main">
        {/* Background blobs halus agar elemen glassmorphism terlihat alami */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        >
          <div className="absolute -top-32 -left-24 h-[420px] w-[420px] rounded-full bg-pink-pearl/25 blur-[110px]" />
          <div className="absolute top-[38%] -right-28 h-[460px] w-[460px] rounded-full bg-pink-pearl/20 blur-[130px]" />
          <div className="absolute bottom-[8%] left-[18%] h-[380px] w-[380px] rounded-full bg-pearl/70 blur-[110px]" />
        </div>
        {children}
      </body>
    </html>
  );
}
