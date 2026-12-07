"use client";

import React, { useState } from 'react';

export default function Page() {
  const [searchTerm, setSearchTerm] = useState("");

  const documentSections = [
    {
      product: "ČESKÁ CELULÓZA – TEMPELAN",
      items: [
        { title: "Info leták", type: "PDF", link: "/documents/ceska-celuloza-tempelan-info.pdf" },
        { title: "Technický list", type: "PDF", link: "/documents/ceska-celuloza-tempelan-tech.pdf" },
        { title: "Produktový list", type: "PDF", link: "/documents/ceska-celuloza-tempelan-produkt.pdf" },
      ]
    },
    {
      product: "EN-TEX",
      items: [
        { title: "Info leták", type: "PDF", link: "/documents/en-tex-info.pdf" },
        { title: "Technický list", type: "PDF", link: "/documents/en-tex-tech.pdf" },
        { title: "Produktový list", type: "PDF", link: "/documents/en-tex-produkt.pdf" },
      ]
    },
    {
      product: "STYROBALL",
      items: [
        { title: "Info leták", type: "PDF", link: "/documents/styroball-info.pdf" },
        { title: "Produktový list", type: "PDF", link: "/documents/styroball-produkt.pdf" },
      ]
    },
    {
      product: "STYROBALL PLUS",
      items: [
        { title: "Info leták", type: "PDF", link: "/documents/styroball-plus-info.pdf" },
      ]
    },
    {
      product: "IZO-BALL",
      items: [
        { title: "Info leták", type: "PDF", link: "/documents/izo-ball-info.pdf" },
        { title: "Produktový list", type: "PDF", link: "/documents/izo-ball-produkt.pdf" },
      ]
    },
    {
      product: "INTELAN",
      items: [
        { title: "Info leták", type: "PDF", link: "/documents/intelan-info.pdf" },
        { title: "Produktový list", type: "PDF", link: "/documents/intelan-produkt.pdf" },
      ]
    },
    {
      product: "Aplikační stroje TAJFUN UNI",
      items: [
        { title: "Info leták", type: "PDF", link: "/documents/tajfun-uni-info.pdf" },
        { title: "Náhradní díly ke stroji Tajfun", type: "PDF", link: "/documents/tajfun-ND.pdf" },
      ]
    },
    {
    product: "Aplikační stroje TAJFUN KLASIK",
      items: [
        { title: "Info leták", type: "PDF", link: "/documents/tajfun-klasik-info.pdf" },
      ]
    },
    
  ];

  // Filtrování podle vyhledávání
  const filteredSections = documentSections.map(sec => ({
    ...sec,
    items: sec.items.filter(doc => 
      sec.product.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.title.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(sec => sec.items.length > 0);

  return (
    <div className="w-full flex flex-col text-brand-dark bg-[var(--color-brand-light)] min-h-screen">
      
      {/* 1. SEKCE: Hlavička stránky */}
      <section className="w-full bg-[var(--color-brand-light)] border-b border-brand-secondary py-16 md:py-24">
        <div className="max-w-[1400px] mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-accent/10 border border-brand-accent/25 text-brand-accent text-xs md:text-sm font-semibold uppercase tracking-wider w-fit mb-5">
            <span>Ke stažení</span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl md:text-[52px] font-bold text-brand-accent tracking-tight mb-4 uppercase leading-tight">
            Technické a produktové listy
          </h1>

          <p className="text-lg md:text-xl text-brand-dark/80 max-w-2xl mx-auto mb-8">
            Kompletní přehled info letáků, technických a produktových listů pro všechny naše materiály a stroje.
          </p>

          {/* Vyhledávací pole */}
          <div className="max-w-md mx-auto relative">
            <input 
              type="text"
              placeholder="Hledat produkt nebo dokument..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-5 py-3.5 pl-12 rounded-xl bg-brand-primary border border-brand-secondary text-brand-dark placeholder-brand-dark/50 focus:outline-none focus:border-brand-accent shadow-sm transition-colors"
            />
            <svg className="w-5 h-5 text-brand-dark/40 absolute left-4 top-1/2 -translate-y-1/2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>
      </section>

      {/* 2. SEKCE: Seznam produktů a dokumentů */}
      <section className="w-full max-w-[1200px] mx-auto px-6 py-16 flex-grow">
        {filteredSections.length === 0 ? (
          <div className="text-center py-12 bg-brand-primary rounded-xl border border-brand-secondary">
            <p className="text-lg text-brand-dark/70">Žádné dokumenty neodpovídají hledanému výrazu.</p>
          </div>
        ) : (
          <div className="space-y-12">
            {filteredSections.map((sec, secIndex) => (
              <div key={secIndex} className="space-y-4">
                <h2 className="font-display text-xl md:text-2xl font-bold text-brand-dark border-b border-brand-secondary pb-3 flex items-center gap-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-brand-accent"></span>
                  {sec.product}
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {sec.items.map((doc, docIndex) => (
                    <div 
                      key={docIndex}
                      className="bg-brand-primary p-5 rounded-xl shadow-sm border border-brand-secondary hover:border-brand-accent transition-all flex items-center justify-between gap-4 group"
                    >
                      <div className="flex items-start gap-3.5 overflow-hidden">
                        {/* Změněno z červené na zelenou značku brand-accent */}
                        <div className="w-10 h-10 rounded-lg bg-brand-accent/10 text-brand-accent border border-brand-accent/20 flex items-center justify-center font-bold text-xs shrink-0">
                          {doc.type}
                        </div>
                        <div className="overflow-hidden">
                          <h3 className="font-semibold text-brand-dark group-hover:text-brand-accent transition-colors truncate text-sm md:text-base">
                            {doc.title}
                          </h3>
                          <span className="text-xs text-brand-dark/60 font-medium">Dokument PDF</span>
                        </div>
                      </div>

                      <a
                        href={doc.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 bg-brand-dark text-white text-xs md:text-sm font-semibold px-3.5 py-2.5 rounded-lg hover:bg-brand-accent transition-colors shrink-0"
                      >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                        </svg>
                        <span>Stáhnout</span>
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

    </div>
  );
}