"use client";

import { useState, type FormEvent } from "react";
import {
  CheckIcon,
  ChevronRightIcon,
} from "@heroicons/react/24/outline";
import { Reveal } from "@/components/ui/Reveal";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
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
              Dapatkan kabar rilisan koleksi terbaru, inspirasi gaya harian, dan
              promo spesial Loume Wear.
            </p>
          </div>

          <div className="w-full md:max-w-md">
            {submitted ? (
              <div className="flex items-center gap-2.5 rounded-full bg-pearl px-5 py-3 text-sm font-medium text-text-main">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-muted-pink text-white">
                  <CheckIcon className="h-3.5 w-3.5" />
                </span>
                <span>
                  Terima kasih! Email kamu sudah tercatat untuk kabar terbaru
                  Loume Wear.
                </span>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex items-center gap-2.5"
              >
                <label htmlFor="newsletter-email" className="sr-only">
                  Alamat email
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Masukkan alamat email kamu"
                  className="w-full rounded-full bg-white px-5 py-3 text-sm text-text-main placeholder:text-text-soft shadow-xs focus:outline-none focus:ring-2 focus:ring-muted-pink"
                />
                <button
                  type="submit"
                  aria-label="Kirim email"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-muted-pink text-white transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-pink focus-visible:ring-offset-2"
                >
                  <ChevronRightIcon className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
