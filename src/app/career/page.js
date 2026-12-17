"use client";

import React from "react";
import Link from "next/link";

export default function CareerPage() {
  return (
    <div className="w-full flex flex-col bg-[var(--color-brand-light)] text-brand-dark">
      {/* 1. SEKCE: Hlavička stránky */}
      <section className="w-full bg-[var(--color-brand-light)] border-b border-brand-secondary py-16 md:py-24">
        <div className="max-w-[1400px] mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-accent/10 border border-brand-accent/25 text-brand-accent text-xs md:text-sm font-semibold uppercase tracking-wider w-fit mb-5 mx-auto">
            <span>Přidejte se k nám</span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl md:text-[52px] font-bold text-brand-accent tracking-tight mb-4 uppercase leading-tight">
            Kariéra v ENROLL CZ
          </h1>

          <p className="text-lg md:text-xl text-brand-dark/80 max-w-2xl mx-auto">
            Pracujte v klidu na jednu směnu kousek od Liberce i Chrastavy.
          </p>
        </div>
      </section>

      {/* 2. SEKCE: Úvodní box a nabídka pozic */}
      <section className="w-full py-12 md:py-16">
        <div className="max-w-5xl mx-auto px-6 w-full space-y-10">
          {/* Zvýrazněný úvodní blok (odpovídá hornímu boxu z návrhu) */}
          <div className="bg-brand-primary border-l-4 border-brand-accent rounded-r-2xl border-y border-r border-brand-secondary p-6 md:p-8 shadow-sm space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold text-brand-accent">
              Pracujte v klidu na jednu směnu kousek od Liberce i Chrastavy.
            </h2>
            <p className="text-brand-dark/90 text-base sm:text-lg leading-relaxed">
              V <strong className="font-semibold text-brand-dark">ENROLL CZ</strong> v Nové
              Vsi vyrábíme přírodní izolace a aplikační stroje{" "}
              <strong className="font-semibold text-brand-dark">TAJFUN</strong>. Zakládáme
              si na férové domluvě, klidném ranním režimu a partě, kde se na sebe můžeme
              spolehnout. Vyberte si pozici, která vám sedne:
            </p>
          </div>

          {/* POZICE 1: Montér aplikačních strojů TAJFUN */}
          <article className="bg-white rounded-3xl border border-brand-secondary p-6 md:p-10 space-y-6 shadow-sm">
            <div className="border-b-2 border-brand-accent pb-3">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-brand-accent">
                1. Montér aplikačních strojů TAJFUN
              </h2>
            </div>

            <div className="space-y-2">
              <p className="text-lg font-bold text-brand-dark">
                Baví vás technika a chcete za sebou vidět hotový stroj? Pojďte montovat naše
                TAJFUNy!
              </p>
              <p className="text-base font-bold text-brand-accent">
                👋 Hledáme šikovného montéra • Nová Ves u Chrastavy • Pouze ranní směna
              </p>
            </div>

            <p className="text-brand-dark/90 leading-relaxed">
              Jsme český výrobce <strong className="font-semibold text-brand-dark">ENROLL CZ</strong>{" "}
              a v naší dílně stavíme profesionální foukací stroje{" "}
              <strong className="font-semibold text-brand-dark">TAJFUN UNI</strong> pro
              přírodní izolace. Hledáme k sobě zručného parťáka, který rozumí mechanice, má
              blízko ke kovovýrobě a rád dotahuje věci do funkčního celku.
            </p>

            {/* Co u nás máte jisté */}
            <div className="bg-brand-primary/50 rounded-2xl border border-brand-secondary/80 p-5 sm:p-6 space-y-3">
              <h3 className="text-lg font-bold text-brand-dark">Co u nás máte jisté:</h3>
              <ul className="space-y-2.5 text-brand-dark/90">
                <li className="flex items-start gap-2.5">
                  <span className="shrink-0">💰</span>
                  <span>
                    <strong className="font-semibold text-brand-dark">
                      Nástupní plat od 30 000 Kč
                    </strong>{" "}
                    + prémie za odvedenou práci a spolehlivost
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="shrink-0">🍲</span>
                  <span>
                    <strong className="font-semibold text-brand-dark">Příspěvek na obědy</strong>
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="shrink-0">⏰</span>
                  <span>
                    <strong className="font-semibold text-brand-dark">
                      Jednosměnný provoz – pouze ranní směna
                    </strong>{" "}
                    (víkendy máte volné)
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="shrink-0">🛠️</span>
                  <span>
                    <strong className="font-semibold text-brand-dark">
                      Práci na konkrétním produktu
                    </strong>{" "}
                    – pod rukama vám vzniká celý stroj od rámu až po oživení
                  </span>
                </li>
              </ul>
            </div>

            {/* Jak to u nás vypadá */}
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-brand-dark">Jak to u nás vypadá:</h3>
              <p className="text-brand-dark/90 leading-relaxed">
                V naší zámečnicko-montážní dílně v Nové Vsi neděláme pásovou výrobu jednoho
                šroubku. Každý stroj projde rukama našeho týmu. Čeká vás poctivá řemeslná a
                montážní práce v malé partě, kde se každý zná jménem a kde se na výsledku
                můžete přímo podepsat.
              </p>
            </div>

            {/* Koho mezi sebe hledáme */}
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-brand-dark">Koho mezi sebe hledáme:</h3>
              <ul className="space-y-2.5 text-brand-dark/90">
                <li className="flex items-start gap-2.5">
                  <span className="text-brand-accent font-bold shrink-0">✔</span>
                  <span>
                    <strong className="font-semibold text-brand-dark">Zručného člověka</strong>{" "}
                    se zkušenostmi z kovovýroby, který si rozumí s nářadím, mechanikou a
                    zvládne i běžnou elektro montáž (nejde o žádnou složitou elektrikařinu,
                    vše ukážeme a zaučíme).
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-brand-accent font-bold shrink-0">✔</span>
                  <span>
                    <strong className="font-semibold text-brand-dark">Férového parťáka</strong>,
                    na kterého je spoleh, drží slovo a záleží mu na tom, aby stroj u
                    zákazníka šlapal na sto procent.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-brand-accent font-bold shrink-0">✔</span>
                  <span>
                    <strong className="font-semibold text-brand-dark">
                      Řidičský průkaz sk. B
                    </strong>{" "}
                    (občasný převoz materiálu nebo servisní výjezd se hodí).
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-brand-accent font-bold shrink-0">✔</span>
                  <span>
                    <strong className="font-semibold text-brand-dark">
                      Zájemce z okolí Chrastavy, Liberce, Hrádku nebo Mníšku
                    </strong>
                    , který ocení stabilní ranní režim bez nočních.
                  </span>
                </li>
              </ul>
            </div>

            {/* Kontaktní výzva */}
            <div className="bg-brand-secondary/35 border border-brand-secondary rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-sm sm:text-base text-brand-dark font-medium">
                Chcete se nezávazně podívat, jak naše Tajfuny vznikají? Zavolejte na{" "}
                <a
                  href="tel:+420776560952"
                  className="font-bold text-brand-accent hover:underline whitespace-nowrap"
                >
                  776 560 952
                </a>{" "}
                nebo napište zprávu. Rádi vám dílnu ukážeme naživo.
              </p>
              <div className="flex flex-wrap gap-2.5 shrink-0">
                <a
                  href="tel:+420776560952"
                  className="bg-brand-accent hover:opacity-90 text-brand-dark font-bold px-4 py-2.5 rounded-xl transition text-sm"
                >
                  Zavolat 776 560 952
                </a>
                <Link
                  href="/contact"
                  className="bg-brand-dark hover:opacity-90 text-white font-semibold px-4 py-2.5 rounded-xl transition text-sm"
                >
                  Napsat zprávu
                </Link>
              </div>
            </div>
          </article>

          {/* POZICE 2: Dělník ve výrobě */}
          <article className="bg-white rounded-3xl border border-brand-secondary p-6 md:p-10 space-y-6 shadow-sm">
            <div className="border-b-2 border-brand-accent pb-3">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-brand-accent">
                2. Dělník ve výrobě
              </h2>
            </div>

            <div className="space-y-2">
              <p className="text-lg font-bold text-brand-dark">
                Už vás nebaví noční? Pojďte k nám na ranní!
              </p>
              <p className="text-base font-bold text-brand-accent">
                👋 Hledáme parťáka do výroby • Nová Ves u Chrastavy • Pouze 1 směna
              </p>
            </div>

            <p className="text-brand-dark/90 leading-relaxed">
              Jsme malá výrobní parta v{" "}
              <strong className="font-semibold text-brand-dark">ENROLL CZ</strong> (žádný
              pásový korporát) a hledáme mezi sebe férového člověka, na kterého je spoleh.
              Vyrábíme a balíme přírodní foukané izolace a hledáme posilu přímo k lince.
            </p>

            {/* Co u nás máte jisté */}
            <div className="bg-brand-primary/50 rounded-2xl border border-brand-secondary/80 p-5 sm:p-6 space-y-3">
              <h3 className="text-lg font-bold text-brand-dark">Co u nás máte jisté:</h3>
              <ul className="space-y-2.5 text-brand-dark/90">
                <li className="flex items-start gap-2.5">
                  <span className="shrink-0">💰</span>
                  <span>
                    <strong className="font-semibold text-brand-dark">
                      Nástupní plat od 25 000 Kč
                    </strong>{" "}
                    + prémie za odvedenou práci a spolehlivost
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="shrink-0">🍲</span>
                  <span>
                    <strong className="font-semibold text-brand-dark">Příspěvek na obědy</strong>
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="shrink-0">⏰</span>
                  <span>
                    <strong className="font-semibold text-brand-dark">
                      Jednosměnný provoz – pouze ranní směna
                    </strong>
                  </span>
                </li>
              </ul>
            </div>

            {/* Jak to u nás vypadá */}
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-brand-dark">Jak to u nás vypadá:</h3>
              <p className="text-brand-dark/90 leading-relaxed">
                Nečekejte sterilní bílou halu – jde o poctivou manuální práci v klasickém
                výrobním provozu se surovinami, kde je o něco chladněji než v kanceláři.
                Ideální třeba pro někoho z okolí, kdo už nechce noční směny, ocení klidný
                ranní režim nebo si chce v pohodě dodělat roky před důchodem.
              </p>
            </div>

            {/* Koho mezi sebe hledáme */}
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-brand-dark">Koho mezi sebe hledáme:</h3>
              <ul className="space-y-2.5 text-brand-dark/90">
                <li className="flex items-start gap-2.5">
                  <span className="text-brand-accent font-bold shrink-0">✔</span>
                  <span>
                    <strong className="font-semibold text-brand-dark">Člověka</strong>, který
                    chodí včas, nekazí práci a když se něco stane, ozve se předem.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-brand-accent font-bold shrink-0">✔</span>
                  <span>
                    <strong className="font-semibold text-brand-dark">Někoho</strong>, koho
                    potěší stabilní ranní režim bez přesčasů a víkendů.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-brand-accent font-bold shrink-0">✔</span>
                  <span>
                    <strong className="font-semibold text-brand-dark">
                      Zájemce z okolí Chrastavy, Hrádku, Mníšku nebo Liberce
                    </strong>
                    , který má vyřešenou cestu do práce.
                  </span>
                </li>
              </ul>
            </div>

            {/* Kontaktní výzva */}
            <div className="bg-brand-secondary/35 border border-brand-secondary rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-sm sm:text-base text-brand-dark font-medium">
                Chcete se nezávazně mrknout, jak to u nás vypadá? Zavolejte na{" "}
                <a
                  href="tel:+420776560952"
                  className="font-bold text-brand-accent hover:underline whitespace-nowrap"
                >
                  776 560 952
                </a>{" "}
                nebo napište zprávu. Ukážeme vám provoz naživo.
              </p>
              <div className="flex flex-wrap gap-2.5 shrink-0">
                <a
                  href="tel:+420776560952"
                  className="bg-brand-accent hover:opacity-90 text-brand-dark font-bold px-4 py-2.5 rounded-xl transition text-sm"
                >
                  Zavolat 776 560 952
                </a>
                <Link
                  href="/contact"
                  className="bg-brand-dark hover:opacity-90 text-white font-semibold px-4 py-2.5 rounded-xl transition text-sm"
                >
                  Napsat zprávu
                </Link>
              </div>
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