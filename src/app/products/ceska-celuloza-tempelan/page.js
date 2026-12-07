"use client";

import React, { useState } from 'react';

export default function CeskaCelulozaTempelanPage() {
  // Stav pro rozbalovací odpovědi v sekci FAQ
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqData = [
    {
      q: "Jaký je vztah mezi značkami ČESKÁ CELULÓZA® a TEMPELAN?",
      a: "Jedná se o jeden a tentýž špičkový český produkt. TEMPELAN byla úplně první foukaná celulózová izolace vyráběná v ČR již od roku 1991. Pod označením ČESKÁ CELULÓZA® dáváme klientům, kteří dávají přednost tuzemským produktům, jasně najevo, že jde o ryze český výrobek od české firmy v majetku českých občanů."
    },
    {
      q: "Lze na izolaci ČESKÁ CELULÓZA® – TEMPELAN získat dotaci z programu Nová zelená úsporám?",
      a: "Ano, izolace plně vyhovuje všem normám a požadavkům dotačních programů Nová zelená úsporám (NZÚ) pro efektivní a úsporné zateplení budov."
    },
    {
      q: "Sedá si materiál po čase v konstrukci?",
      a: "Při dodržení předepsaných aplikačních objemových hmotností materiál v šikminách a příčkách vůbec nesesedá (0 %) a garantujeme jeho stálé tepelně-izolační i akustické vlastnosti po celou dobu životnosti stavby."
    },
    {
      q: "Do jakých staveb je izolace vhodná?",
      a: "ČESKÁ CELULÓZA® – TEMPELAN je vhodná pro všechny typy staveb – od běžných rodinných domů, novostaveb, nízkoenergetických a pasivních domů až po rekonstrukce, bytové domy, výrobní haly či školy."
    },
    {
      q: "Jak probíhá zafoukání a jak dlouho trvá?",
      a: "Zafoukávání se provádí pomocí speciálních aplikačních strojů (např. TAJFUN nebo KRENDL). Aplikace je mimořádně rychlá – běžný dům o rozloze 100 m² je kompletně zateplen za jediný den bez nutnosti složitých příprav a nepořádku."
    }
  ];

  const techParams = [
    { label: "Součinitel tepelné vodivosti", value: "0,039 W/m·K" },
    { label: "Součinitel tepelné vodivosti dle objemové hmotnosti", value: "v rozmezí 0,0365 – 0,0396 W/m·K" },
    { label: "Klasifikace reakce na oheň podle ČSN EN 13501-1+A1:2010, čl.12", value: "třída reakce na oheň Bfl – s1" },
    { label: "Klasifikace reakce na oheň podle ČSN EN 13501-1+A1:2010, čl.11", value: "třída reakce na oheň E" },
    { label: "Šíření plamene po povrchu", value: "is = 0,00 mm/min - nedochází k šíření plamene" },
    { label: "Součinitel zvukové pohltivosti", value: "αw = 0,80 třída B" },
    { label: "Odpor proti proudění vzduchu", value: "2,0 kPa.s/m²" },
    { label: "Faktor difúzního odporu μ", value: "< 1,5" },
    { label: "Objemová hmotnost volně foukaná (podlahy, stropy)", value: "30 – 65 kg/m³ (dle vrstvy)" },
    { label: "Objemová hmotnost v šikminách", value: "45 – 65 kg/m³ (dle vrstvy)" },
    { label: "Objemová hmotnost ve svislých dutinách", value: "minimálně 65 kg/m³" },
    { label: "Předepsané objemové hmotnosti dle prostoru umístění izolace, aby nedošlo k sesednutí izolace", value: "viz tabulka „správných objemových hmotností“" },
    { label: "Sesedavost při foukání do šikmin", value: "ŽÁDNÉ SEDÁNÍ - při správné aplikaci 0%" },
    { label: "Sesedavost při foukání do svislých dutin", value: "ŽÁDNÉ SEDÁNÍ - při správné aplikaci 0% - třída SC O pro objemovou hmotnost 65 kg/m³" },
    { label: "Sesedavost při vystavení nárazu za podmínek konstantní teploty a vlhkosti", value: "Scli ≤ 11 %, SD ≤ 6 % pro objemovou hmotnost 60 kg/m³" },
    { label: "Obsah vlhkosti", value: "max. 5%" },
    { label: "Působení mikroorganismů", value: "ŽÁDNÉ (díky ekologickým přídavkům obsaženým ve výrobku)" },
    { label: "Korozivní účinky na kovy", value: "nepůsobí korozivně" },
    { label: "Biologická odolnost", value: "třída BA0" },
    { label: "Hygroskopické sorpční vlastnosti", value: "hygroskopické sorpční a desorpční křivky" },
    { label: "Balení", value: "balíky 12,5 kg" },
    { label: "European Assessment Document (EAD)", value: "č.040138-00-1201" },
    { label: "ETA – Evropské technické schválení:", value: "číslo ETA-13/0159 vydané dne 14.02.2018 TZÚS Praha s.p." }
  ];

  return (
    <div className="w-full flex flex-col text-brand-dark bg-[var(--color-brand-light)]">
      
      {/* 1. SEKCE: Hero sekce */}
      <section className="w-full bg-[var(--color-brand-light)] border-b border-brand-secondary overflow-hidden">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 min-h-[55vh] md:min-h-[65vh]">
          
          {/* Levá polovina: Text na čistém světlém podkladu */}
          <div className="flex flex-col justify-center px-6 py-12 md:px-12 lg:py-16 lg:pr-12 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-accent/10 border border-brand-accent/25 text-brand-accent text-xs md:text-sm font-semibold uppercase tracking-wider w-fit mb-5">
              <span>Foukaná izolace</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl md:text-[48px] font-bold text-brand-accent tracking-tight mb-4 uppercase leading-tight">
              ČESKÁ CELULÓZA ® <br className="hidden sm:inline" />– TEMPELAN
            </h1>

            <p className="text-lg md:text-2xl font-medium text-brand-dark mb-4 leading-snug">
              Tradiční česká foukaná přírodní tepelná a akustická celulózová izolace
            </p>

            <p className="text-sm md:text-base font-medium text-brand-dark/70 uppercase tracking-wider mb-8">
              nesedá • chráněno proti ohni • nenasákne vlhkost
            </p>
          </div>

          {/* Pravá polovina: Fotografie bez překryvů a ztmavení */}
          <div className="relative min-h-[320px] sm:min-h-[400px] lg:min-h-full w-full">
            <img 
              src="/images/tempelan.webp" 
              alt="Izolace Česká celulóza - Tempelan" 
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>

        </div>
      </section>

      {/* 2. SEKCE: Zelená motta */}
      <section className="w-full bg-brand-primary py-12 border-b border-brand-secondary shadow-sm">
        <div className="max-w-[1400px] mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8 text-center">
          <p className="text-base md:text-lg font-semibold text-brand-accent uppercase tracking-wider">
            „ŠPIČKOVÁ ČESKÁ TEPELNÁ A AKUSTICKÁ IZOLACE“
          </p>
          <p className="text-base md:text-lg font-semibold text-brand-accent uppercase tracking-wider">
            „NAŠE RECYKLACE JE PROSPĚŠNÁ PRO CELOU SPOLEČNOST“
          </p>
        </div>
      </section>

      {/* 3. SEKCE: Hlavní obsah – Text s obrázkem */}
      <section className="w-full max-w-[1400px] mx-auto px-6 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          <div className="space-y-6">
            <h2 className="font-display text-3xl md:text-[36px] font-bold text-brand-dark leading-tight">
              Přírodní teplo a akustický komfort z České republiky
            </h2>
            <div className="text-base md:text-[18px] text-brand-dark/80 space-y-4 leading-relaxed">
              <p>
                <strong>ČESKÁ CELULÓZA® – TEMPELAN</strong> je vysoce kvalitní foukaná celulózová izolace vyráběná z čistého, výběrového sběrového a novinového papíru, zušlechtěného přírodními minerálními přísadami proti ohni, plísním a škůdcům.
              </p>
              <p>
                Jde o tradiční tuzemský výrobek uvedený na československý a český trh již v květnu 1991. Označením <strong>ČESKÁ CELULÓZA®</strong> dáváme našim klientům, kteří upřednostňují tuzemskou kvalitu, jasně najevo, že jde o pravý a nefalšovaný český produkt od firmy v majetku českých občanů.
              </p>
              <p>
                Díky své struktuře a aplikaci foukáním dokonale vyplní každý detail konstrukce i těžko přístupné spáry bez vzniku tepelných mostů. Skvěle chrání před chladem v zimě i přehříváním v létě a vyniká mimořádným akustickým útlumem.
              </p>
              <p>
                Na dotek je to heboučká celulózová vata šedé barvy. Neobsahuje žádné pichlavé částice a manipulace s ní je stejně příjemná jako s buničitou vatou pro lékařské použití.
              </p>
            </div>
            
            <div className="pt-4 flex flex-wrap gap-4">
              <a 
                href="#technicke-parametry" 
                className="inline-block bg-brand-accent text-brand-dark font-bold px-8 py-3 rounded-md shadow-md hover:opacity-90 transition-opacity"
              >
                Technické specifikace
              </a>
            </div>
          </div>

          <div className="rounded-xl overflow-hidden shadow-xl border-4 border-brand-primary bg-brand-primary">
            <img 
              src="/images/tempelan_balik.webp" 
              alt="Česká celulóza - Tempelan balíky" 
              className="w-full h-auto object-cover"
            />
          </div>
          
        </div>
      </section>

      {/* 4. SEKCE: Full-bleed mřížka 2x2 */}
      <section className="w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 w-full">
          
          {/* 1. blok: Obrázek */}
          <div className="w-full h-[350px] md:h-[450px] overflow-hidden relative bg-white">
            <img 
              src="/images/tempelanbalik.webp" 
              alt="Balík foukané izolace Česká celulóza - Tempelan" 
              className="w-full h-full object-contain"
            />
          </div>

          {/* 2. blok: Béžový panel */}
          <div className="w-full bg-[var(--color-brand-secondary)] text-brand-dark p-10 md:p-16 flex flex-col justify-center">
            <h3 className="font-display text-2xl md:text-3xl font-bold mb-6 text-brand-accent uppercase">
              Proč zvolit Českou celulózu – Tempelan?
            </h3>
            <ul className="space-y-3 text-base md:text-lg text-brand-dark">
              <li className="flex items-start gap-3">
                <span className="text-brand-accent font-bold">✓</span>
                <span>Přírodní ochrana proti ohni, plísním, hnilobám a hlodavcům.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-brand-accent font-bold">✓</span>
                <span>O 40 % lepší tepelně-izolační vlastnosti než minerální vaty.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-brand-accent font-bold">✓</span>
                <span>Vynikající akustická izolace – spolehlivě tlumí hluk z okolí i mezi místnostmi.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-brand-accent font-bold">✓</span>
                <span>Materiál přirozeně dýchá a zabraňuje kondenzaci vlhkosti.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-brand-accent font-bold">✓</span>
                <span>Splňuje požadavky dotačních programů (Nová zelená úsporám).</span>
              </li>
            </ul>
          </div>

          {/* 3. blok: Zelený panel */}
          <div className="w-full bg-brand-accent text-brand-primary p-10 md:p-16 flex flex-col justify-center">
            <h3 className="font-display text-2xl md:text-3xl font-bold mb-6 uppercase">
              Rychlá aplikace bez nepořádku
            </h3>
            <ul className="space-y-3 text-base md:text-lg font-medium">
              <li className="flex items-start gap-3">
                <span>•</span>
                <span>Běžný dům o ploše 100 m² zateplíme za jediný den.</span>
              </li>
              <li className="flex items-start gap-3">
                <span>•</span>
                <span>Foukaná izolace dokonale vyplní těžko dostupné dutiny, krovy i příčky.</span>
              </li>
              <li className="flex items-start gap-3">
                <span>•</span>
                <span>Nevyžaduje náročný úklid ani složité přípravné práce.</span>
              </li>
              <li className="flex items-start gap-3">
                <span>•</span>
                <span>Aplikace je možná přímo na záklop, trámové stropy i do podlah.</span>
              </li>
            </ul>
          </div>

          {/* 4. blok: Obrázek */}
          <div className="w-full h-[350px] md:h-[450px] overflow-hidden relative">
            <img 
              src="/images/realizacekarta.webp" 
              alt="Detail struktury celulózové izolace" 
              className="w-full h-full object-cover"
            />
          </div>

        </div>
      </section>

      {/* 5. SEKCE: Kde a kam lze izolaci použít */}
      <section className="w-full max-w-[1400px] mx-auto px-6 py-16 md:py-24">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-[36px] font-bold text-brand-dark mb-4">
            Použití a oblasti aplikace
          </h2>
          <p className="text-brand-dark/80 max-w-2xl mx-auto text-lg">
            ČESKÁ CELULÓZA® – TEMPELAN se univerzálně přizpůsobí jakékoliv konstrukci bez spár či mezer.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-brand-primary p-8 rounded-xl shadow-md border border-brand-secondary">
            <h3 className="font-display text-xl font-bold text-brand-dark mb-4 pb-2 border-b border-brand-secondary flex items-center gap-3">
              <span className="text-brand-accent text-2xl">🏠</span> Kam izolaci aplikujeme?
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-brand-dark/80">
              <li className="flex items-center gap-2">Půdní prostory a krovy</li>
              <li className="flex items-center gap-2">Šikmé střechy</li>
              <li className="flex items-center gap-2">Obvodové stěny domů</li>
              <li className="flex items-center gap-2">Vnitřní příčky a podlahy</li>
              <li className="flex items-center gap-2">Trámové a stropní konstrukce</li>
              <li className="flex items-center gap-2">Rovné nepochozí plochy</li>
            </ul>
          </div>

          <div className="bg-brand-primary p-8 rounded-xl shadow-md border border-brand-secondary">
            <h3 className="font-display text-xl font-bold text-brand-dark mb-4 pb-2 border-b border-brand-secondary flex items-center gap-3">
              <span className="text-brand-accent text-2xl">🏗️</span> Pro jaké stavby je vhodný?
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-brand-dark/80">
              <li className="flex items-center gap-2">Rodinné domy</li>
              <li className="flex items-center gap-2">Novostavby & rekonstrukce</li>
              <li className="flex items-center gap-2">Nízkoenergetické & pasivní domy</li>
              <li className="flex items-center gap-2">Bytové domy</li>
              <li className="flex items-center gap-2">Výrobní haly</li>
              <li className="flex items-center gap-2">Školy a veřejné budovy</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 6. SEKCE: Často kladené dotazy (FAQ) */}
      <section className="w-full bg-brand-secondary/20 py-16 md:py-24 border-t border-b border-brand-secondary">
        <div className="max-w-[1000px] mx-auto px-6">
          <h2 className="font-display text-3xl md:text-[36px] font-bold text-center text-brand-dark mb-12">
            Často kladené dotazy
          </h2>

          <div className="space-y-4">
            {faqData.map((item, index) => (
              <div 
                key={index}
                className="bg-brand-primary rounded-lg shadow-sm border border-brand-secondary overflow-hidden"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full p-6 text-left font-display font-semibold text-lg md:text-xl text-brand-dark flex justify-between items-center hover:text-brand-accent transition-colors"
                >
                  <span>{item.q}</span>
                  <span className="text-2xl ml-4 font-normal">
                    {openFaq === index ? "−" : "+"}
                  </span>
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-6 text-brand-dark/80 text-base leading-relaxed border-t border-brand-secondary pt-4">
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. SEKCE: Technické parametry a ke stažení */}
      <section id="technicke-parametry" className="w-full max-w-[1400px] mx-auto px-6 py-16 md:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="font-display text-3xl md:text-[36px] font-bold text-brand-dark mb-2">
              Technické informace a parametry
            </h2>
            <p className="text-brand-dark/80 text-lg">
              Certifikované vlastnosti foukané celulózové izolace ČESKÁ CELULÓZA® – TEMPELAN.
            </p>
          </div>

          <a
            href="/documents/ceska-celuloza-tempelan-info.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 bg-brand-dark text-white font-semibold px-6 py-3 rounded-md hover:bg-black transition-colors shrink-0"
          >
            <svg className="w-5 h-5 text-brand-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l-3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5a2 2 0 012 2v14a2 2 0 01-2 2z" />
            </svg>
            Stáhnout leták(PDF)
          </a>
          <a
            href="/documents/ceska-celuloza-tempelan-tech.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 bg-brand-dark text-white font-semibold px-6 py-3 rounded-md hover:bg-black transition-colors shrink-0"
          >
            <svg className="w-5 h-5 text-brand-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l-3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5a2 2 0 012 2v14a2 2 0 01-2 2z" />
            </svg>
            Stáhnout technické specifikace (PDF)
          </a>

        </div>

        <div className="bg-brand-primary rounded-xl shadow-md overflow-hidden border border-brand-secondary">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-brand-dark text-white font-display text-sm md:text-base">
                  <th className="py-4 px-6 font-semibold">Technická vlastnost</th>
                  <th className="py-4 px-6 font-semibold">Hodnota a specifikace</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-secondary text-sm md:text-base">
                {techParams.map((param, index) => (
                  <tr 
                    key={index} 
                    className={index % 2 === 0 ? "bg-brand-primary" : "bg-brand-secondary/10"}
                  >
                    <td className="py-4 px-6 font-medium text-brand-dark">{param.label}</td>
                    <td className="py-4 px-6 text-brand-dark/80">{param.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

    </div>
  );
}