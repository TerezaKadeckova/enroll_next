"use client";

import React from 'react';
import Link from 'next/link';

export default function TermsandconditionsPage() {
  return (
    <div className="w-full flex flex-col bg-[var(--color-brand-light)] text-brand-dark py-12 md:py-20">
      <div className="max-w-4xl mx-auto px-6 w-full space-y-8">
        
        {/* Hlavička dokumentu */}
        <div className="bg-brand-primary p-8 md:p-10 rounded-3xl border border-brand-secondary shadow-md">
          <span className="inline-block text-brand-accent font-semibold uppercase tracking-wider text-xs sm:text-sm mb-2">
            Dokumenty a právní informace
          </span>
          <h1 className="font-display text-2xl md:text-4xl font-bold text-brand-dark tracking-tight mb-6 leading-tight">
            VŠEOBECNÉ PODMÍNKY A INFORMACE
          </h1>

          {/* Identifikace provozovatele */}
          <div className="bg-brand-secondary/30 p-6 rounded-2xl border border-brand-secondary">
            <h2 className="font-display font-bold text-brand-dark text-lg mb-4">
              Identifikace provozovatele
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-6 text-sm md:text-base">
              <p><span className="font-medium text-brand-dark/75">Společnost:</span> <strong>ENROLL CZ spol. s r.o.</strong></p>
              <p><span className="font-medium text-brand-dark/75">Sídlo:</span> Nová Ves 190, 463 31 Nová Ves u Liberce</p>
              <p><span className="font-medium text-brand-dark/75">IČO:</span> 25460161</p>
              <p><span className="font-medium text-brand-dark/75">DIČ:</span> CZ25460161</p>
              <p className="sm:col-span-2 pt-1">
                <span className="font-medium text-brand-dark/75">Kontakt:</span>{' '}
                <a href="mailto:info@enroll.cz" className="text-brand-accent hover:underline font-medium">
                  info@enroll.cz
                </a>{' '}
                |{' '}
                <a href="tel:+420482720511" className="hover:text-brand-accent transition-colors">
                  +420 482 720 511
                </a>
              </p>
            </div>
            <p className="text-xs text-brand-dark/70 italic mt-4">
              (dále jen „Poskytovatel“ nebo „Společnost“)
            </p>
          </div>
        </div>

        {/* Hlavní obsah dokumentu */}
        <div className="bg-brand-primary p-8 md:p-12 rounded-3xl border border-brand-secondary shadow-md space-y-8 leading-relaxed text-brand-dark/90 text-sm md:text-base">
          
          {/* 1. Základní ustanovení */}
          <section className="space-y-3">
            <h2 className="font-display text-xl md:text-2xl font-bold text-brand-accent border-b border-brand-secondary pb-2">
              1. Základní ustanovení
            </h2>
            <p>
              <strong>1.1.</strong> Tyto podmínky upravují pravidla používání webových stránek a postup při zasílání nezávazných poptávek provozovateli.
            </p>
            <p>
              <strong>1.2.</strong> Webové stránky slouží k prezentaci produktů, strojírenské techniky, izolačních materiálů a služeb Společnosti a k umožnění kontaktu a zasílání nezávazných poptávek ze strany návštěvníků webu (dále jen „Zájemce“).
            </p>
          </section>

          {/* 2. Nezávazné poptávky a nabídky */}
          <section className="space-y-3">
            <h2 className="font-display text-xl md:text-2xl font-bold text-brand-accent border-b border-brand-secondary pb-2">
              2. Nezávazné poptávky a nabídky
            </h2>
            <p>
              <strong>2.1.</strong> Veškerá prezentace produktů, strojírenské techniky či materiálů na webových stránkách má výhradně informativní charakter a nepředstavuje návrh na uzavření smlouvy (nabídku) ve smyslu § 1731 zákona č. 89/2012 Sb., občanský zákoník.
            </p>
            <p>
              <strong>2.2.</strong> Odesláním kontaktního nebo poptávkového formuláře na webu nedochází k uzavření kupní smlouvy ani jiné závazné smlouvy. Poptávka je považována za nezávazný projev zájmu o informace nebo vypracování cenové nabídky.
            </p>
            <p>
              <strong>2.3.</strong> Na základě obdržené poptávky kontaktuje Poskytovatel Zájemce (e-mailem nebo telefonicky) s doplňujícími dotazy či s vypracovanou konkrétní cenovou nabídkou. Smluvní vztah vzniká až následným oboustranným potvrzením či akceptací konkrétní cenové nabídky nebo podpisem samostatné smlouvy.
            </p>
          </section>

          {/* 3. Ochrana autorských práv */}
          <section className="space-y-3">
            <h2 className="font-display text-xl md:text-2xl font-bold text-brand-accent border-b border-brand-secondary pb-2">
              3. Ochrana autorských práv a obsahu webu
            </h2>
            <p>
              <strong>3.1.</strong> Veškerý obsah umístěný na webových stránkách (texty, fotografie, grafika, technická dokumentace, videa, loga a ochranné známky) je chráněn autorským právem a dalšími právními předpisy na ochranu duševního vlastnictví.
            </p>
            <p>
              <strong>3.2.</strong> Jakékoliv kopírování, šíření nebo jiné užití obsahu webu bez předchozího písemného souhlasu Společnosti je zakázáno.
            </p>
          </section>

          {/* 4. Odpovědnost za informace */}
          <section className="space-y-3">
            <h2 className="font-display text-xl md:text-2xl font-bold text-brand-accent border-b border-brand-secondary pb-2">
              4. Odpovědnost za informace
            </h2>
            <p>
              <strong>4.1.</strong> Poskytovatel dbá na správnost a aktuálnost informací uvedených na webových stránkách, avšak nenese odpovědnost za případné neúmyslné nepřesnosti či překlepy v technických specifikacích nebo popisech produktů.
            </p>
            <p>
              <strong>4.2.</strong> Závazné parametry, ceny a dodací podmínky jsou vždy sjednávány individuálně v rámci konkrétní cenové nabídky.
            </p>
          </section>

          {/* 5. Ochrana osobních údajů */}
          <section className="space-y-3">
            <h2 className="font-display text-xl md:text-2xl font-bold text-brand-accent border-b border-brand-secondary pb-2">
              5. Ochrana osobních údajů
            </h2>
            <p>
              Zpracování osobních údajů získaných prostřednictvím kontaktních a poptávkových formulářů se řídí samostatným dokumentem{' '}
              <Link href="/gdpr" className="text-brand-accent font-semibold hover:underline">
                Zásady a podmínky ochrany osobních údajů (GDPR)
              </Link>
              , který je dostupný na těchto webových stránkách.
            </p>
          </section>

          {/* 6. Závěrečná ustanovení */}
          <section className="space-y-3">
            <h2 className="font-display text-xl md:text-2xl font-bold text-brand-accent border-b border-brand-secondary pb-2">
              6. Závěrečná ustanovení
            </h2>
            <p>
              <strong>6.1.</strong> Tyto podmínky jsou platné a účinné od <strong>1. 1. 2026</strong>.
            </p>
            <p>
              <strong>6.2.</strong> Poskytovatel si vyhrazuje právo tyto podmínky kdykoliv upravit či aktualizovat.
            </p>
          </section>

          {/* Patička dokumentu s tlačítkem zpět */}
          <div className="pt-6 border-t border-brand-secondary flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="font-bold text-brand-dark">
              Účinnost od: <span className="text-brand-accent">1. 1. 2026</span>
            </p>
            <Link 
              href="/" 
              className="inline-block bg-brand-dark text-white font-semibold px-6 py-2.5 rounded-xl hover:bg-black transition-colors text-sm"
            >
              ← Zpět na úvodní stránku
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}