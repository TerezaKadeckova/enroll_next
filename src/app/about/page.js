"use client";

import React from 'react';
import Link from 'next/link';

function About() {
  return (
    <div className="w-full flex flex-col text-brand-dark bg-[var(--color-brand-light)]">
      
      {/* 1. SEKCE: Hero sekce se světlým Glassmorphismem přes fotku (stejný styl jako TAJFUN a KOLANT) */}
      <section className="relative w-full min-h-[70vh] md:min-h-[80vh] flex items-end justify-center overflow-hidden py-12 md:py-16">
        {/* Pozadí - fotka (zde si vložte fotku areálu, výroby nebo izolace) */}
        <img 
          src="/images/about_hero.webp" 
          alt="ENROLL CZ - Výroba ekologických izolací" 
          className="absolute inset-0 w-full h-full object-cover z-0"
        />
        
        {/* Světlá karta z matného skla u spodní hrany */}
        <div className="relative z-20 px-6 w-full max-w-5xl mx-auto flex justify-center">
          <div className="bg-gray-100/80 backdrop-blur-xl border border-white/80 rounded-3xl p-6 md:p-10 shadow-[0_8px_32px_0_rgba(31,38,135,0.15)] text-center w-full">
            
            <span className="inline-block text-brand-dark/80 font-semibold uppercase tracking-wider text-xs sm:text-sm mb-2">
              Příběh, který už od roku 1990 hřeje české domovy
            </span>
            
            <h1 className="font-display text-3xl md:text-[42px] font-bold text-brand-accent tracking-tight mb-4 uppercase leading-tight">
              ENROLL CZ spol. s r.o.
            </h1>

            <p className="text-brand-dark/90 max-w-3xl mx-auto text-sm md:text-base font-normal leading-relaxed mb-3">
              Naše společnost se zabývá výrobou a aplikací špičkových foukaných tepelných izolací z celulózy <strong>TEMPELAN – ČESKÁ CELULÓZA</strong> nebo izolace z bavlněných vláken <strong>EN-TEX</strong>, dále pak výrobou a aplikací jedinečných tepelně izolačních materiálů z polystyrenové izolace <strong>STYROBALL</strong> a <strong>STYROBALL PLUS</strong>.
            </p>

            <p className="text-brand-accent font-semibold text-xs md:text-sm uppercase tracking-wider pt-2">
              Základním rysem výrobních a obchodních aktivit naší společnosti je EKOLOGIE
            </p>

          </div>
        </div>
      </section>

      {/* 2. SEKCE: Hlavní obsahová sekce */}
      <section className="w-full bg-brand-light py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-6">
          
          <div className="space-y-6 text-center">
            <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-brand-accent leading-tight">
              Od smělého nápadu po poctivou českou výrobu.
            </h2>
            
            <p className="text-brand-dark/80 leading-relaxed font-normal text-base md:text-lg">
              Příběh společnosti <strong>ENROLL CZ</strong> se začal psát už v roce 1990. Doba byla bouřlivá, plná změn a nových možností. Když tehdy po Československu cestoval zástupce finské firmy a prezentoval myšlenku ekologických tepelných izolací ze sběrového papíru, málokdo tušil, jak velký potenciál v sobě tento obor skrývá.
              <br /><br />
              Pro zakladatele firmy, <strong>Ing. Aleše Svobodu</strong>, to byla výzva, která ho okamžitě nadchla. Vycestoval do Finska, aby viděl výrobu na vlastní oči. Tam pochopil klíčovou věc – srdce a kolébka celulózového průmyslu leží v USA. Následovaly týdny vyjednávání, stovky odeslaných faxů přes Atlantik a nakonec osobní jednání v americkém Ohiu, kde podepsal kontrakt na dodávku první špičkové technologie do ČR.
              <br /><br />
              Už v <strong>květnu 1991</strong> se v Liberci rozjela výroba celulózové izolace <strong>TEMPELAN</strong> a český trh získal do té doby nevídaný, vysoce účinný ekologický materiál.
            </p>
             
            <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-brand-accent leading-tight pt-6">
              Inovace, které změnily trh.
            </h2>
            <p className="text-brand-dark/80 leading-relaxed font-normal text-base md:text-lg">
              <strong>Stroje TAJFUN i recyklace.</strong><br />
              Poptávka po kvalitním zateplení rostla a bylo potřeba posunout i samotnou aplikaci. V roce 1995 proto vznikl první vlastní zafoukávací stroj <strong>TAJFUN</strong> (dnešní generace TAJFUN UNI), který se stal synonymem pro spolehlivost na stavbách.
              <br /><br />
              O rok později, v roce 1996, firma rozšířila své portfolio o recyklaci EPS a postupně rozvinula export do celé Evropy. V roce 2001 se celá výroba přesunula do moderního areálu v Nové Vsi u Liberce, kde ENROLL CZ sídlí a tvoří dodnes.
            </p>

            <p className="text-brand-dark/80 leading-relaxed font-medium text-base md:text-lg pt-2">
              Nezůstáváme však stát na místě:
            </p>

            {/* Odrážky */}
            <div className="pt-4 border-t border-brand-secondary flex flex-col space-y-4 font-normal text-brand-dark text-left bg-brand-primary p-6 md:p-8 rounded-2xl border shadow-sm">
              <div className="flex items-start space-x-3">
                <span className="text-brand-accent font-bold text-lg leading-none mt-0.5">✓</span>
                <div><strong>Foukaná bavlněná izolace:</strong> Výroba izolací ze zbytků textilu a bavlněných vláken (EN-TEX).</div>
              </div>
              
              <div className="flex items-start space-x-3">
                <span className="text-brand-accent font-bold text-lg leading-none mt-0.5">✓</span>
                <div><strong>Energetická nezávislost:</strong> Naše výrobky nejsou náročné na spotřebu energie při výrobě. Díky tomu si udržují stabilní cenu i v době kolísajících cen energií a šetří peněženky i přírodu.</div>
              </div>

              <div className="flex items-start space-x-3">
                <span className="text-brand-accent font-bold text-lg leading-none mt-0.5">✓</span>
                <div><strong>Cirkulární ekonomika:</strong> Recyklace odpadních minerálních izolací z rekonstrukcí a demolic.</div>
              </div>
            </div>

            <div className="pt-6">
              <Link 
                href="/contact" 
                className="inline-block bg-brand-accent hover:opacity-90 text-brand-dark font-bold px-8 py-3.5 rounded-xl shadow-md transition-all"
              >
                Napište nám
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* 3. SEKCE: Fotografie vedení firmy s popiskem */}
      <section className="w-full bg-brand-light pb-16 md:pb-24">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-6">
          <div className="relative max-w-3xl mx-auto">
            <img 
              src="/images/zakladatel_a_syn.webp" 
              alt="Zakladatel Aleš Svoboda se synem" 
              className="w-full h-auto rounded-2xl shadow-xl border border-brand-secondary/40 object-cover"
            />
          </div>
          <p className="text-brand-dark/90 font-medium max-w-2xl mx-auto text-base md:text-lg italic leading-relaxed">
            „Tradice, která zavazuje. Zakladatel <strong>Aleš Svoboda</strong> se synem, který jako mistr výroby postupně přebírá rodinné know-how a vede <strong>ENROLL CZ</strong> do další éry.“
          </p>
        </div>
      </section>

      {/* 4. SEKCE: Tradice a pečeť 35 let (předěláno z tmavého pozadí na čistý světlý design) */}
      <section className="w-full bg-brand-secondary/30 py-16 md:py-24 border-t border-b border-brand-secondary">
        <div className="max-w-5xl mx-auto px-6">
          <div className="bg-brand-primary rounded-3xl p-8 md:p-12 shadow-md border border-brand-secondary grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            
            {/* Textová část vlevo */}
            <div className="lg:col-span-2 space-y-4 text-center lg:text-left">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-accent/10 border border-brand-accent/25 text-brand-accent text-xs font-semibold uppercase tracking-wider">
                Rodinná firma od roku 1991
              </span>

              <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-brand-dark leading-tight">
                Tradice, rodina a budoucnost bez kompromisů
              </h2>

              <p className="text-brand-dark/80 font-normal leading-relaxed text-sm md:text-base">
                ENROLL CZ je ryze českou rodinnou firmou, jejíž kořeny sahají až do roku 1991. Síla našich produktů nespočívá jen v certifikované kvalitě a technologickém náskoku, ale především v <strong>předávání poctivého řemesla z otce na syna.</strong>
              </p>

              <p className="text-brand-dark/80 font-normal leading-relaxed text-sm md:text-base">
                Zatímco zakladatel Aleš Svoboda vtiskl firmě vizionářského ducha a odvahu, jeho syn dnes z pozice mistra dohlíží na každodenní preciznost výroby a postupně přebírá veškeré tajemství oboru. Společně tak garantujeme, že izolace z Nové Vsi u Liberce budou i pro nadcházející generace synonymem pro <strong>poctivé české teplo domova</strong>.
              </p>
                
              <p className="text-brand-accent font-semibold text-sm pt-2">
                Základním rysem výrobních a obchodních aktivit naší společnosti ENROLL CZ spol. s r.o. je EKOLOGIE.
              </p>
            </div>

            {/* Pečeť vpravo */}
            <div className="relative flex items-center justify-center p-4">
              <div className="absolute w-[220px] h-[220px] bg-brand-accent/15 rounded-full blur-2xl pointer-events-none"></div>
              <img 
                src="/images/pecet_35let.png" 
                alt="Pečeť 35 let na trhu" 
                className="relative z-10 max-w-[220px] h-auto object-contain drop-shadow-lg"
              />
            </div>

          </div>
        </div>
      </section>

      {/* 5. SEKCE: Spodní sekce Proč si vybrat ENROLL CZ */}
      <section className="w-full bg-brand-light py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-6 text-center space-y-10">
          
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-brand-accent leading-tight">
            Proč si vybrat ENROLL CZ?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <div className="p-6 bg-brand-primary rounded-2xl border border-brand-secondary shadow-sm flex flex-col space-y-3">
              <div className="flex items-center space-x-2">
                <span className="text-brand-accent font-bold text-xl leading-none">✓</span>
                <h3 className="font-bold text-brand-dark text-lg leading-snug">Průkopníci ekologie</h3>
              </div>
              <p className="text-brand-dark/80 text-sm leading-relaxed">
                Izolujeme udržitelně z recyklovaných materiálů již od roku 1991.
              </p>
            </div>

            <div className="p-6 bg-brand-primary rounded-2xl border border-brand-secondary shadow-sm flex flex-col space-y-3">
              <div className="flex items-center space-x-2">
                <span className="text-brand-accent font-bold text-xl leading-none">✓</span>
                <h3 className="font-bold text-brand-dark text-lg leading-snug">Vlastní vývoj a výroba</h3>
              </div>
              <p className="text-brand-dark/80 text-sm leading-relaxed">
                Stroje TAJFUN i izolace TEMPELAN a EN-TEX držíme pod jednou střechou.
              </p>
            </div>

            <div className="p-6 bg-brand-primary rounded-2xl border border-brand-secondary shadow-sm flex flex-col space-y-3">
              <div className="flex items-center space-x-2">
                <span className="text-brand-accent font-bold text-xl leading-none">✓</span>
                <h3 className="font-bold text-brand-dark text-lg leading-snug">Stabilita a férovost</h3>
              </div>
              <p className="text-brand-dark/80 text-sm leading-relaxed">
                České know-how, rodinný přístup a energeticky nenáročná výroba bez zbytečného zdražování.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* 6. SEKCE: Spodní motto */}
      <section className="w-full bg-brand-primary py-12 text-center text-brand-dark border-t border-brand-secondary/60">
        <div className="max-w-3xl mx-auto px-6">
          <p className="font-serif italic font-normal text-base md:text-lg">
            „Vy si užívejte hřejivý domov, o to dokonalé zateplení se postaráme my.“
          </p>
        </div>
      </section>

    </div>
  );
}

export default About;