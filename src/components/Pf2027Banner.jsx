"use client";

import React from "react";
import Link from "next/link";

export default function Pf2027Banner() {
  return (
    <section className="w-full bg-brand-light pt-8 pb-4">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0d2812] via-[#1a4d20] to-[#133818] border border-brand-secondary shadow-xl p-6 sm:p-10 md:p-12 text-brand-light">
          {/* Jemné dekorativní odlesky v pozadí */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[var(--color-brand-accent-light)]/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-white/5 blur-3xl"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Levá část: Přání PF 2027 */}
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-[var(--color-brand-accent-light)] text-xs font-bold uppercase tracking-widest">
                <span>Krásné svátky</span>
              </div>

              <div className="flex items-baseline gap-4 flex-wrap">
                <span className="font-display text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-[var(--color-brand-accent-light)] drop-shadow-sm">
                  PF 2027
                </span>
                <span className="text-sm sm:text-base uppercase tracking-widest text-white/80 font-semibold">
                  ENROLL CZ spol. s r.o.
                </span>
              </div>

              <p className="text-base sm:text-lg text-white/95 leading-relaxed max-w-2xl font-normal">
                Děkujeme vám za projevenou důvěru a spolupráci v uplynulém roce.
                Přejeme vám klidné a hřejivé vánoční svátky plné pohody a do nového
                roku <strong className="text-white font-semibold">2027</strong>{" "}
                pevné zdraví, spoustu energie a teplý domov bez starostí.
              </p>
            </div>

            {/* Pravá část: Výrazně zvýrazněná vánoční otevírací doba */}
            <div className="lg:col-span-5">
              <div className="bg-[var(--color-brand-light)] text-brand-dark border-2 border-[var(--color-brand-accent-light)] rounded-2xl p-5 sm:p-6 shadow-2xl space-y-4">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-brand-accent">
                    Vánoční otevírací doba
                  </span>
                  <span className="text-xs font-bold uppercase tracking-wide px-3 py-1 rounded-full bg-brand-accent text-white">
                    Zavřeno
                  </span>
                </div>

                {/* Zvýrazněný termín uzavření */}
                <div className="bg-brand-primary border border-brand-secondary rounded-xl px-4 py-3 text-center">
                  <div className="text-xs uppercase tracking-wider font-semibold text-brand-dark/70 mb-0.5">
                    Provozovna uzavřena
                  </div>
                  <div className="font-display text-xl sm:text-2xl font-extrabold text-brand-dark">
                    19. 12. 2026 – 3. 1. 2027
                  </div>
                </div>

                <p className="text-sm sm:text-base text-brand-dark/90 leading-relaxed">
                  Od <strong>19. 12. 2026</strong> do <strong>3. 1. 2027</strong> bude
                  provozovna z důvodu vánočních svátků uzavřena.{" "}
                  <span className="font-bold text-brand-accent">
                    Od 4. 1. 2027 se na vás opět těšíme.
                  </span>
                </p>

                <div className="pt-3 border-t border-brand-secondary/70 flex items-center justify-end text-xs text-brand-dark/75">
                  
                  <Link
                    href="/contact"
                    className="text-brand-dark font-bold hover:text-brand-accent transition-colors"
                  >
                    Kontakty &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}