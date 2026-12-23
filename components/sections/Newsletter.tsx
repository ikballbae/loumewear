"use client";

import { useState, type FormEvent } from "react";
import { ChevronRightIcon } from "@heroicons/react/24/outline";
import { SITE_CONFIG } from "@/lib/config";
import { Reveal } from "@/components/ui/Reveal";

export function Newsletter() {
  const [message, setMessage] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const text =
      message.trim() ||
      "Halo Loume Wear, saya ingin bertanya tentang koleksi terbaru.";
    const url = `${SITE_CONFIG.whatsappUrl}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setMessage("");
  };

  return (
    <section className="mx-auto w-full max-w-[1280px] px-3 md:px-6">
      <Reveal>
        <div className="glass-surface flex flex-col justify-between gap-6 rounded-[28px] md:rounded-[34px] p-6 md:flex-row md:items-center md:p-9">
          <div>
            <h2 className="text-[clamp(1.65rem,2.6vw,2.25rem)] font-semibold leading-tight tracking-[-0.02em] text-text-soft">
              <span className="font-accent font-normal text-muted-pink">
                Connect
              </span>{" "}
              with us
            </h2>
            <p className="mt-2 max-w-md text-sm text-text-soft">
              Punya pertanyaan seputar produk, ukuran, atau koleksi terbaru?
              Hubungi kami langsung lewat WhatsApp {SITE_CONFIG.whatsapp}.
            </p>
          </div>

          <div className="w-full md:max-w-md">
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2.5"
            >
              <label htmlFor="whatsapp-message" className="sr-only">
                Pesan WhatsApp
              </label>
              <input
                id="whatsapp-message"
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tulis pesan untuk WhatsApp kami..."
                className="w-full rounded-full bg-white px-5 py-3 text-sm text-text-main placeholder:text-text-soft shadow-xs focus:outline-none focus:ring-2 focus:ring-muted-pink"
              />
              <button
                type="submit"
                aria-label="Kirim pesan ke WhatsApp"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-muted-pink text-white transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-pink focus-visible:ring-offset-2"
              >
                <ChevronRightIcon className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
