"use client";

import React from "react";
import Link from "next/link";

function Pricelist() {
  const celluloseRows = [
    {
      area: "Rovná plocha půdy",
      m2Prices: [
        "cena od   90,- Kč / m2 / vrstva 10 cm",
        "cena od 180,- Kč / m2 / vrstva 20 cm",
        "cena od 300,- Kč / m2 / vrstva 30 cm",
        "cena od 480,- Kč / m2 / vrstva 40 cm",
      ],
      m3Prices: [
        "cena od    900,- Kč / m3",
        "cena od    900,- Kč / m3",
        "cena od 1.000,- Kč / m3",
        "cena od 1.200,- Kč / m3",
      ],
    },
    {
      area: "Šikmina do 30 stupňů sklonu",
      m2Prices: [
        "cena od 100,- Kč / m2 / vrstva 10 cm",
        "cena od 220,- Kč / m2 / vrstva 20 cm",
        "cena od 360,- Kč / m2 / vrstva 30 cm",
        "cena od 520,- Kč / m2 / vrstva 40 cm",
      ],
      m3Prices: [
        "cena od 1.000,- Kč / m3",
        "cena od 1.100,- Kč / m3",
        "cena od 1.200,- Kč / m3",
        "cena od 1.300,- Kč / m3",
      ],
    },
    {
      area: "Šikmina cca 45 stupňů",
      m2Prices: [
        "cena od 110,- Kč / m2 / vrstva 10 cm",
        "cena od 240,- Kč / m2 / vrstva 20 cm",
        "cena od 390,- Kč / m2 / vrstva 30 cm",
        "cena od 560,- Kč / m2 / vrstva 40 cm",
      ],
      m3Prices: [
        "cena od 1.100,- Kč / m3",
        "cena od 1.200,- Kč / m3",
        "cena od 1.300,- Kč / m3",
        "cena od 1.400,- Kč / m3",
      ],
    },
  ];

  const polystyreneRows = [
    {
      name: "Zásypová hmota z kuliček EPS - STYROBALL",
      companyPriceNoVat: "850,- Kč/m3",
      companyPriceWithVat: "1.028,50 Kč/m3",
      packageVolume: "0,25 m3",
      storePriceNoVat: "od cca 1.000,- Kč/m3",
      storePriceWithVat: "od cca 1.210,- Kč/m3",
    },
    {
      name: "Zásypová hmota z kuliček EPS - STYROBALL PLUS",
      companyPriceNoVat: "900,- Kč/m3",
      companyPriceWithVat: "1.089,- Kč/m3",
      packageVolume: "0,25 m3",
      storePriceNoVat: "od cca 1.100,- Kč/m3",
      storePriceWithVat: "od cca 1.331,- Kč/m3",
    },
    {
      name: "IZO-BALL",
      companyPriceNoVat: "900,- Kč/m3",
      companyPriceWithVat: "1.089,- Kč/m3",
      packageVolume: "0,25 m3",
      storePriceNoVat: "od cca 1.100,- Kč/m3",
      storePriceWithVat: "od cca 1.331,- Kč/m3",
    },
  ];

  return (
    <div className="w-full flex flex-col bg-[var(--color-brand-light)] text-brand-dark">
      {/* 1. SEKCE: Hlavička stránky */}
      <section className="w-full bg-[var(--color-brand-light)] border-b border-brand-secondary py-16 md:py-24">
        <div className="max-w-[1400px] mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-accent/10 border border-brand-accent/25 text-brand-accent text-xs md:text-sm font-semibold uppercase tracking-wider w-fit mb-5 mx-auto">
            <span>Přehled cen</span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl md:text-[52px] font-bold text-brand-accent tracking-tight mb-4 uppercase leading-tight">
            Ceníky
          </h1>

          <p className="text-lg md:text-xl text-brand-dark/80 max-w-2xl mx-auto">
            Orientační ceny foukané celulózové izolace včetně aplikace a ceny výrobků z
            polystyrenu.
          </p>
        </div>
      </section>

      {/* 2. SEKCE: Ceníky */}
      <section className="w-full py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-6 w-full space-y-12">
          {/* CENÍK 1: Foukaná celulózová izolace */}
          <article className="bg-white rounded-3xl border border-brand-secondary p-6 md:p-8 space-y-6 shadow-sm">
            <div className="space-y-2 border-b border-brand-secondary/70 pb-4">
              <span className="text-brand-accent font-semibold uppercase tracking-wider text-xs sm:text-sm">
                Aplikace včetně zafoukání
              </span>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-brand-dark uppercase">
                ORIENTAČNÍ CENY foukané celulózové izolace i s aplikací, TEDY VČETNĚ ZAFOUKÁNÍ
              </h2>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-brand-secondary">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-brand-primary text-brand-dark border-b border-brand-secondary">
                    <th className="p-4 font-bold align-bottom min-w-[180px]">
                      Konstrukce / plocha
                    </th>
                    <th className="p-4 font-bold align-bottom min-w-[240px]">
                      Cena za m2 bez DPH - izolace včetně zafoukání
                    </th>
                    <th className="p-4 font-bold align-bottom min-w-[190px]">
                      Cena za m3 bez DPH - izolace včetně zafoukání
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-secondary/60">
                  {celluloseRows.map((row) => (
                    <tr key={row.area} className="hover:bg-brand-light/60 transition-colors">
                      <td className="p-4 font-bold text-brand-dark align-top">
                        {row.area}
                      </td>
                      <td className="p-4 align-top">
                        <ul className="space-y-1.5 font-mono text-xs sm:text-sm text-brand-dark/90">
                          {row.m2Prices.map((price, idx) => (
                            <li key={idx}>{price}</li>
                          ))}
                        </ul>
                      </td>
                      <td className="p-4 align-top">
                        <ul className="space-y-1.5 font-mono text-xs sm:text-sm text-brand-dark/90">
                          {row.m3Prices.map((price, idx) => (
                            <li key={idx}>{price}</li>
                          ))}
                        </ul>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-brand-primary/60 border border-brand-secondary rounded-2xl p-4 sm:p-5 text-sm text-brand-dark/90 leading-relaxed">
              Uvedené ceny jsou bez DPH a bez dopravy. V případě foukání izolace do objektu
              určeného pro stálé bydlení se k uvedeným cenám připočítává DPH ve výši 12%.
              Ostatní objekty 21%.
            </div>
          </article>

          {/* CENÍK 2: Výrobky z polystyrenu */}
          <article className="bg-white rounded-3xl border border-brand-secondary p-6 md:p-8 space-y-6 shadow-sm">
            <div className="space-y-2 border-b border-brand-secondary/70 pb-4">
              <span className="text-brand-accent font-semibold uppercase tracking-wider text-xs sm:text-sm">
                Zásypové hmoty EPS
              </span>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-brand-dark uppercase">
                Ceník našich výrobků z polystyrénu
              </h2>
              <p className="text-sm sm:text-base text-brand-dark/80 font-medium pt-1">
                Ceny při odběru v místě naší firmy nebo v prodejnách stavebnin:
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-brand-secondary">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-brand-primary text-brand-dark border-b border-brand-secondary">
                    <th className="p-4 font-bold align-bottom min-w-[220px]">
                      Název výrobku
                    </th>
                    <th className="p-4 font-bold align-bottom min-w-[180px]">
                      Cena bez DPH a bez dopravy při vlastním odběru v naší firmě (Nová Ves u Chrastavy)
                    </th>
                    <th className="p-4 font-bold align-bottom min-w-[180px]">
                      Cena včetně DPH (cena bez dopravy) při vlastním odběru v naší firmě (Nová Ves u Chrastavy)
                    </th>
                    <th className="p-4 font-bold align-bottom min-w-[120px]">
                      Objem balení
                    </th>
                    <th className="p-4 font-bold align-bottom min-w-[180px]">
                      Doporučená prodejní cena bez DPH v prodejnách se stavebními materiály
                    </th>
                    <th className="p-4 font-bold align-bottom min-w-[180px]">
                      Doporučená prodejní cena včetně DPH v prodejnách se stavebními materiály
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-secondary/60">
                  {polystyreneRows.map((row) => (
                    <tr key={row.name} className="hover:bg-brand-light/60 transition-colors">
                      <td className="p-4 font-bold text-brand-dark">{row.name}</td>
                      <td className="p-4 font-mono text-xs sm:text-sm text-brand-dark/90">
                        {row.companyPriceNoVat}
                      </td>
                      <td className="p-4 font-mono text-xs sm:text-sm text-brand-dark/90">
                        {row.companyPriceWithVat}
                      </td>
                      <td className="p-4 font-mono text-xs sm:text-sm text-brand-dark/90">
                        {row.packageVolume}
                      </td>
                      <td className="p-4 font-mono text-xs sm:text-sm text-brand-dark/90">
                        {row.storePriceNoVat}
                      </td>
                      <td className="p-4 font-mono text-xs sm:text-sm text-brand-dark/90">
                        {row.storePriceWithVat}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-brand-primary/60 border border-brand-secondary rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="font-mono text-sm font-bold text-brand-dark">
                1 m3 &nbsp; = &nbsp; 4 pytle po 250 litrech
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-brand-accent hover:opacity-90 text-brand-dark font-bold px-5 py-2.5 rounded-xl transition-all text-sm w-fit"
              >
                Nezávazná poptávka &rarr;
              </Link>
            </div>
          </article>

          <div className="pt-2">
            <Link
              href="/"
              className="inline-block bg-brand-dark text-white font-semibold px-6 py-2.5 rounded-xl hover:opacity-90 transition"
            >
              ← Zpět na úvodní stránku
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Pricelist;