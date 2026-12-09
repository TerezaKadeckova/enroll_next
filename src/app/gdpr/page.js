"use client";

import React from 'react';
import Link from 'next/link';

export default function GdprPage() {
  return (
    <div className="w-full flex flex-col bg-[var(--color-brand-light)] text-brand-dark py-12 md:py-20">
      <div className="max-w-4xl mx-auto px-6 w-full space-y-8">
        
        {/* Hlavička dokumentu */}
        <div className="bg-brand-primary p-8 md:p-10 rounded-3xl border border-brand-secondary shadow-md">
          <span className="inline-block text-brand-accent font-semibold uppercase tracking-wider text-xs sm:text-sm mb-2">
            Dokumenty a právní informace
          </span>
          <h1 className="font-display text-2xl md:text-4xl font-bold text-brand-dark tracking-tight mb-6 leading-tight">
            ZÁSADY A PODMÍNKY OCHRANY OSOBNÍCH ÚDAJŮ (GDPR)
          </h1>

          {/* Identifikační box správce */}
          <div className="bg-brand-secondary/30 p-6 rounded-2xl border border-brand-secondary text-sm md:text-base space-y-1">
            <p className="font-bold text-brand-dark text-lg mb-2">ENROLL CZ spol. s r.o.</p>
            <p><span className="font-medium">Sídlo:</span> Nová Ves 190, 463 31 Nová Ves u Liberce</p>
            <p><span className="font-medium">IČO:</span> 25460161 | <span className="font-medium">DIČ:</span> CZ25460161</p>
            <p>
              <span className="font-medium">E-mail:</span>{' '}
              <a href="mailto:info@enroll.cz" className="text-brand-accent hover:underline font-medium">
                info@enroll.cz
              </a>{' '}
              | <span className="font-medium">Telefon:</span>{' '}
              <a href="tel:+420482720511" className="hover:text-brand-accent transition-colors">
                +420 482 720 511
              </a>
            </p>
          </div>
        </div>

        {/* Hlavní obsah dokumentu */}
        <div className="bg-brand-primary p-8 md:p-12 rounded-3xl border border-brand-secondary shadow-md space-y-10 leading-relaxed text-brand-dark/90 text-sm md:text-base">
          
          {/* SEKCE I */}
          <section className="space-y-6">
            <h2 className="font-display text-xl md:text-2xl font-bold text-brand-accent border-b border-brand-secondary pb-3">
              I. Ochrana osobních údajů (Správce osobních údajů)
            </h2>

            <div className="space-y-2">
              <h3 className="font-display font-bold text-lg text-brand-dark">1.1 Akceptace podmínek</h3>
              <p>
                Vložením osobních údajů na webových stránkách/platformě potvrzuje Uživatel, že je srozuměn s podmínkami ochrany osobních údajů, vyjadřuje svůj souhlas s jejich zněním a v celém rozsahu je akceptuje.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="font-display font-bold text-lg text-brand-dark">1.2 Identifikace správce</h3>
              <p>
                Poskytovatel, společnost <strong>ENROLL CZ spol. s r.o.</strong>, IČO: 25460161 (dále jen „Poskytovatel“ nebo „Správce“), je správcem osobních údajů uživatelů podle čl. 4 bod 7) nařízení Evropského parlamentu a Rady (EU) 2016/679 o ochraně fyzických osob v souvislosti se zpracováním osobních údajů a o volném pohybu těchto údajů a o zrušení směrnice 95/46/ES (obecné nařízení o ochraně osobních údajů) (dále jen „GDPR“). Poskytovatel se zavazuje zpracovávat osobní údaje v souladu s právními předpisy, zejména GDPR a zákony ČR.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="font-display font-bold text-lg text-brand-dark">1.3 Definice osobních údajů</h3>
              <p>
                Osobními údaji jsou veškeré informace o identifikované nebo identifikovatelné fyzické osobě; identifikovatelnou fyzickou osobou je fyzická osoba, kterou lze přímo či nepřímo identifikovat, zejména odkazem na určitý identifikátor, například jméno, identifikační číslo, lokační údaje, síťový identifikátor nebo na jeden či více zvláštních prvků fyzické, fyziologické, genetické, psychické, ekonomické, kulturní nebo společenské identity této fyzické osoby.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-display font-bold text-lg text-brand-dark">1.4 Účely a právní základy zpracování</h3>
              <p>
                Při objednávce nebo odeslání poptávky jsou vyžadovány osobní údaje, které jsou nutné pro úspěšné vyřízení objednávky/poptávky (jméno a příjmení, adresa, kontaktní údaje).
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Vyřízení objednávky a plnění smlouvy:</strong> Účelem zpracování je vyřízení objednávky uživatele a výkon práv a povinností vyplývajících ze smluvního vztahu mezi Poskytovatelem a Uživatelem. Zákonným důvodem je plnění smlouvy dle čl. 6 odst. 1 písm. b) GDPR a plnění právních povinností dle čl. 6 odst. 1 písm. c) GDPR.
                </li>
                <li>
                  <strong>Přímý marketing:</strong> Účelem je dále zasílání obchodních sdělení a činění dalších marketingových aktivit. Zákonným důvodem je oprávněný zájem Poskytovatele dle čl. 6 odst. 1 písm. f) GDPR spočívající v přímém marketingu vůči stávajícím zákazníkům.
                </li>
              </ul>
            </div>

            <div className="space-y-2">
              <h3 className="font-display font-bold text-lg text-brand-dark">1.5 Subdodavatelé (Příjemci údajů)</h3>
              <p>
                Poskytovatel pro plnění smlouvy a provozování služeb využívá služeb prověřených subdodavatelů, zejména poskytovatele mailingových služeb (přičemž osobní údaje mohou být ukládány i ve 3. zemích při splnění záruk dle GDPR) a poskytovatele webhostingu/aplikací. Subdodavatelé jsou prověřeni z hlediska bezpečného zpracování. Poskytovatel a subdodavatel webhostingu uzavřeli smlouvu o zpracování osobních údajů, na jejímž základě subdodavatel odpovídá za řádné zabezpečení fyzického, hardwarového i softwarového perimetru.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="font-display font-bold text-lg text-brand-dark">1.6 Doba uchovávání údajů</h3>
              <p>
                Poskytovatel ukládá osobní údaje Uživatele po dobu nezbytnou k výkonu práv a povinností vyplývajících ze smluvního vztahu mezi Poskytovatelem a Uživatelem a uplatňování nároků z těchto smluvních vztahů (tj. po dobu <strong>15 let</strong> od ukončení smluvního vztahu, s ohledem na zákonné promlčecí lhůty a daňové povinnosti). Po uplynutí této doby budou údaje bezpečně vymazány nebo skartovány.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-display font-bold text-lg text-brand-dark">1.7 Práva subjektu údajů</h3>
              <p>Uživatel má právo:</p>
              <ul className="list-disc pl-6 space-y-1.5">
                <li>Požadovat přístup ke svým osobním údajům dle čl. 15 GDPR.</li>
                <li>Na opravu nepřesných či doplnění neúplných osobních údajů dle čl. 16 GDPR.</li>
                <li>Na výmaz osobních údajů (právo „být zapomenut“) dle čl. 17 GDPR.</li>
                <li>Na omezení zpracování dle čl. 18 GDPR.</li>
                <li>Vznést námitku proti zpracování dle čl. 21 GDPR (zejména proti zpracování pro účely přímého marketingu).</li>
                <li>Na přenositelnost údajů k jinému správci dle čl. 20 GDPR.</li>
              </ul>
            </div>

            <div className="space-y-2">
              <h3 className="font-display font-bold text-lg text-brand-dark">1.8 Právo podat stížnost</h3>
              <p>
                Uživatel má právo podat stížnost u dozorového úřadu – Úřadu pro ochranu osobních údajů (
                <a href="https://www.uoou.cz" target="_blank" rel="noopener noreferrer" className="text-brand-accent hover:underline">
                  www.uoou.cz
                </a>
                ), pokud se domnívá, že bylo porušeno jeho právo na ochranu osobních údajů.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="font-display font-bold text-lg text-brand-dark">1.9 Dobrovolnost poskytnutí údajů</h3>
              <p>
                Uživatel nemá povinnost osobní údaje poskytnout. Poskytnutí osobních údajů je však nutným požadavkem pro uzavření a plnění smlouvy. Bez poskytnutí osobních údajů není možné smlouvu uzavřít či ji ze strany Poskytovatele plnit.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="font-display font-bold text-lg text-brand-dark">1.10 Automatizované rozhodování</h3>
              <p>
                Ze strany Poskytovatele nedochází k automatizovanému individuálnímu rozhodování ani profilování ve smyslu čl. 22 GDPR.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-display font-bold text-lg text-brand-dark">1.11 Marketingový souhlas a obchodní sdělení</h3>
              <p>Zájemce o využívání služeb Poskytovatele vyplněním kontaktního nebo poptávkového formuláře:</p>
              <ol className="list-decimal pl-6 space-y-2">
                <li>
                  Souhlasí s použitím svých osobních údajů pro účely elektronického zasílání obchodních sdělení, reklamních materiálů, přímého prodeje, průzkumů trhu a přímých nabídek produktů ze strany Poskytovatele a třetích subjektů, ne však častěji než 1× týdně.
                </li>
                <li>
                  Prohlašuje, že zasílání těchto informací nepovažuje za nevyžádanou reklamu ve smyslu zák. č. 40/1995 Sb. ve znění novel, neboť se zasíláním informací ve spojení s § 7 zák. č. 480/2004 Sb. výslovně souhlasí.
                </li>
              </ol>
              <div className="bg-brand-secondary/30 p-4 rounded-xl border border-brand-secondary text-sm mt-2">
                <strong>Upozornění:</strong> Souhlas dle tohoto odstavce může Uživatel kdykoli bezplatně odvolat zasláním e-mailu na{' '}
                <a href="mailto:info@enroll.cz" className="text-brand-accent hover:underline font-medium">
                  info@enroll.cz
                </a>{' '}
                nebo kliknutím na odhlašovací odkaz v zápatí každého obchodního sdělení.
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="font-display font-bold text-lg text-brand-dark">1.12 Soubory Cookie</h3>
              <p>
                Poskytovatel používá v rámci zvyšování kvality služeb, personalizace nabídky, sběru anonymních dat a pro analytické účely ve své webové prezentaci tzv. soubory cookie. Používáním webu v souladu s nastavením Vašeho webového prohlížeče nebo udělením souhlasu prostřednictvím cookie lišty souhlasíte s využitím této technologie.
              </p>
            </div>
          </section>

          <hr className="border-brand-secondary" />

          {/* SEKCE II */}
          <section className="space-y-6">
            <div>
              <h2 className="font-display text-xl md:text-2xl font-bold text-brand-accent border-b border-brand-secondary pb-3">
                II. Práva a povinnosti mezi správcem a zpracovatelem (Zpracovatelská smlouva)
              </h2>
              <p className="text-sm italic text-brand-dark/70 mt-3">
                (Tato část se uplatní v případech, kdy Poskytovatel vystupuje jako zpracovatel osobních údajů pro Uživatele – např. při poskytování softwarové nebo webové platformy).
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="font-display font-bold text-lg text-brand-dark">2.1 Vztah správce a zpracovatele</h3>
              <p>
                Poskytovatel je ve vztahu k osobním údajům klientů Uživatele zpracovatelem dle čl. 28 GDPR. Uživatel je správcem těchto údajů.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="font-display font-bold text-lg text-brand-dark">2.2 Předmět úpravy</h3>
              <p>
                Tyto podmínky upravují vzájemná práva a povinnosti při zpracování osobních údajů, ke kterým Poskytovatel získal přístup v rámci plnění smlouvy / licenční smlouvy uzavřené formou odsouhlasení všeobecných obchodních podmínek na webu Poskytovatele.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="font-display font-bold text-lg text-brand-dark">2.3 Rozsah a způsob zpracování</h3>
              <p>
                Poskytovatel se zavazuje pro Uživatele zpracovávat osobní údaje v rozsahu a za účelem stanoveným v čl. 2.4 – 2.7 těchto podmínek. Prostředky zpracování budou automatizované. Poskytovatel bude v rámci zpracování osobní údaje shromažďovat, ukládat na nosiče informací, uchovávat, blokovat a likvidovat. Poskytovatel není oprávněn osobní údaje zpracovávat v rozporu nebo nad rámec stanovený těmito podmínkami.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-display font-bold text-lg text-brand-dark">2.4 Rozsah zpracovávaných údajů</h3>
              <p>Poskytovatel se zavazuje pro Uživatele zpracovávat:</p>
              <ul className="list-disc pl-6 space-y-1.5">
                <li>Běžné osobní údaje,</li>
                <li>Zvláštní kategorie údajů podle čl. 9 GDPR, které Uživatel získal v souvislosti s vlastní obchodní činností.</li>
              </ul>
            </div>

            <div className="space-y-2">
              <h3 className="font-display font-bold text-lg text-brand-dark">2.5 Účel zpracování</h3>
              <p>
                Poskytovatel se zavazuje pro Uživatele zpracovávat osobní údaje za účelem zpracování poptávek a požadavků klientů získaných z kontaktního nebo poptávkového formuláře.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="font-display font-bold text-lg text-brand-dark">2.6 Místo zpracování</h3>
              <p>
                Osobní údaje je možné zpracovávat pouze na pracovištích Poskytovatele nebo jeho subdodavatelů podle čl. 2.8 těchto podmínek, a to výhradně na území Evropské unie.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="font-display font-bold text-lg text-brand-dark">2.7 Doba zpracování</h3>
              <p>
                Poskytovatel se zavazuje pro Uživatele zpracovávat osobní údaje klientů Uživatele po dobu nezbytnou k výkonu práv a povinností vyplývajících ze smluvního vztahu mezi Poskytovatelem a Uživatelem a z uplatňování nároků z těchto smluvních vztahů (tj. po dobu <strong>15 let</strong> od ukončení smluvního vztahu).
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="font-display font-bold text-lg text-brand-dark">2.8 Zapojení dalších zpracovatelů (Subdodavatelů)</h3>
              <p>
                Uživatel uděluje povolení se zapojením subdodavatele jakožto dalšího zpracovatele podle čl. 28 odst. 2 GDPR (poskytovatel hostingu aplikace). Uživatel dále uděluje Poskytovateli obecné povolení zapojit do zpracování dalšího zpracovatele osobních údajů. Poskytovatel však musí Uživatele písemně/e-mailem informovat o všech zamýšlených změnách týkajících se přijetí dalších zpracovatelů a poskytnout Uživateli možnost vyslovit vůči těmto změnám námitky. Poskytovatel je povinen uložit svým subdodavatelům stejné povinnosti na ochranu osobních údajů, jako jsou stanoveny v těchto podmínkách.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-display font-bold text-lg text-brand-dark">2.9 Technická a organizační opatření</h3>
              <p>Poskytovatel se zavazuje, že zpracovávání osobních údajů bude zabezpečeno zejména následujícím způsobem:</p>
              <ol className="list-decimal pl-6 space-y-2">
                <li>Osobní údaje jsou zpracovávány v souladu s právními předpisy a na základě pokynů Uživatele.</li>
                <li>Poskytovatel technicky a organizačně zabezpečí ochranu zpracovávaných osobních údajů tak, aby nemohlo dojít k neoprávněnému nebo nahodilému přístupu k údajům, k jejich změně, zničení či ztrátě, neoprávněným přenosům, k jejich jinému neoprávněnému zpracování či zneužití.</li>
                <li>Přijatá opatření zajišťují neustálou důvěrnost, integritu, dostupnost a odolnost systémů a služeb zpracování.</li>
                <li>Ochrana osobních údajů podléhá interním bezpečnostním předpisům Poskytovatele.</li>
                <li>K osobním údajům budou mít přístup pouze oprávněné osoby Poskytovatele a subdodavatelů přistupující k údajům pod jednoznačným identifikátorem.</li>
                <li>Oprávněné osoby jsou povinny zachovávat mlčenlivost o osobních údajích a o bezpečnostních opatřeních. Tato povinnost trvá i po skončení pracovněprávního či jiného vztahu k Poskytovateli.</li>
                <li>Poskytovatel bude Uživateli nápomocen při vyřizování žádostí subjektů údajů při výkonu jejich práv a při plnění povinností dle čl. 32 až 36 GDPR.</li>
                <li>Po ukončení plnění je Poskytovatel povinen všechny osobní údaje vymazat nebo vrátit Uživateli, neukládá-li zvláštní právní předpis jinak.</li>
                <li>Poskytovatel poskytne Uživateli informace potřebné k doložení splnění povinností a umožní audity či inspekce prováděné Uživatlem nebo jím pověřeným auditorem.</li>
              </ol>
            </div>

            <div className="space-y-2">
              <h3 className="font-display font-bold text-lg text-brand-dark">2.10 Součinnost Uživatele</h3>
              <p>
                Uživatel se zavazuje neprodleně ohlašovat všechny jemu známé skutečnosti, které by mohly nepříznivě ovlivnit řádné a včasné plnění závazků vyplývajících z těchto podmínek, a poskytnout Poskytovateli potřebnou součinnost.
              </p>
            </div>
          </section>

          <hr className="border-brand-secondary" />

          {/* SEKCE III */}
          <section className="space-y-6">
            <h2 className="font-display text-xl md:text-2xl font-bold text-brand-accent border-b border-brand-secondary pb-3">
              III. Závěrečná ustanovení
            </h2>

            <div className="space-y-2">
              <h3 className="font-display font-bold text-lg text-brand-dark">3.1 Platnost</h3>
              <p>
                Tyto podmínky pozbývají platnosti uplynutím doby uvedené v čl. 1.6 a čl. 2.7 těchto podmínek.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="font-display font-bold text-lg text-brand-dark">3.2 Souhlas uživatele</h3>
              <p>
                Uživatel souhlasí s těmito podmínkami zaškrtnutím souhlasu prostřednictvím internetového formuláře. Zaškrtnutím souhlasu vyjadřuje Uživatel, že si tyto podmínky přečetl, vyjadřuje s nimi svůj souhlas a v celém rozsahu je akceptuje.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="font-display font-bold text-lg text-brand-dark">3.3 Změna podmínek</h3>
              <p>
                Poskytovatel je oprávněn tyto podmínky měnit či doplňovat. Poskytovatel je povinen bez zbytečného odkladu zveřejnit novou verzi podmínek na svých internetových stránkách, popřípadě zašle novou verzi Uživateli na jeho e-mailovou adresu.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-display font-bold text-lg text-brand-dark">3.4 Kontaktní údaje Správce</h3>
              <p>Veškeré dotazy, připomínky a žádosti týkající se zpracování osobních údajů lze směřovat na:</p>
              <ul className="list-disc pl-6 space-y-1.5">
                <li><strong>Firma:</strong> ENROLL CZ spol. s r.o.</li>
                <li><strong>Sídlo:</strong> Nová Ves 190, 463 31 Nová Ves u Liberce</li>
                <li>
                  <strong>Telefon:</strong>{' '}
                  <a href="tel:+420482720511" className="hover:text-brand-accent transition-colors">
                    +420 482 720 511
                  </a>
                </li>
                <li>
                  <strong>E-mail:</strong>{' '}
                  <a href="mailto:info@enroll.cz" className="text-brand-accent hover:underline font-medium">
                    info@enroll.cz
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-2">
              <h3 className="font-display font-bold text-lg text-brand-dark">3.5 Rozhodné právo</h3>
              <p>
                Vztahy těmito podmínkami výslovně neupravené se řídí GDPR a právním řádem České republiky, zejména zákonem č. 89/2012 Sb., občanský zákoník, v platném znění.
              </p>
            </div>

            {/* Účinnost a návrat */}
            <div className="pt-6 border-t border-brand-secondary flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="font-bold text-brand-dark">
                Tyto podmínky nabývají účinnosti dnem: <span className="text-brand-accent">1. 1. 2026</span>
              </p>
              <Link 
                href="/" 
                className="inline-block bg-brand-dark text-white font-semibold px-6 py-2.5 rounded-xl hover:bg-black transition-colors text-sm"
              >
                ← Zpět na úvodní stránku
              </Link>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}