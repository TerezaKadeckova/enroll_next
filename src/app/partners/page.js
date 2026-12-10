"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { partners, regionNames } from "@/data/partners";

const PartnersMap = dynamic(() => import("@/components/PartnersMap"), {
  ssr: false,
  loading: () => (
    <div className="h-[460px] w-full rounded-2xl bg-brand-primary/50 border border-brand-secondary flex items-center justify-center text-brand-dark/70">
      Načítám mapu...
    </div>
  ),
});

export default function PartnersPage() {
  const [selectedRegion, setSelectedRegion] = useState("ALL");
  const [selectedType, setSelectedType] = useState("ALL");
  const [activePartnerId, setActivePartnerId] = useState(null);

  const filteredPartners = useMemo(() => {
    return partners.filter((p) => {
      if (p.active === false) return false;
      if (selectedRegion !== "ALL" && p.region !== selectedRegion) return false;

      const note = (p.category_note || "").toLowerCase();
      const isConcrete = note.includes("betonárna") || note.includes("aplikační");
      if (selectedType === "STORES" && isConcrete) return false;
      if (selectedType === "PLANTS" && !isConcrete) return false;

      return true;
    });
  }, [selectedRegion, selectedType]);

  return (
    <div className="w-full flex flex-col bg-[var(--color-brand-light)] text-brand-dark">
      {/* 1. SEKCE: Hlavička stránky ve stylu ostatních stránek */}
      <section className="w-full bg-[var(--color-brand-light)] border-b border-brand-secondary py-16 md:py-24">
        <div className="max-w-[1400px] mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-accent/10 border border-brand-accent/25 text-brand-accent text-xs md:text-sm font-semibold uppercase tracking-wider w-fit mb-5 mx-auto">
            <span>Spolupráce</span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl md:text-[52px] font-bold text-brand-accent tracking-tight mb-4 uppercase leading-tight">
            Naši partneři
          </h1>

          <p className="text-lg md:text-xl text-brand-dark/80 max-w-2xl mx-auto">
            Spolupracujeme s prověřenými realizačními firmami, projektanty a dodavateli
            izolačních materiálů IZO-BALL / STYROBALL a polystyrenbetonu.
          </p>
        </div>
      </section>

      {/* 2. SEKCE: Filtry, mapa a seznam partnerů */}
      <section className="w-full py-12">
        <div className="max-w-7xl mx-auto px-6 w-full space-y-8">
          {/* Filtry */}
          <div className="bg-brand-primary p-5 rounded-2xl border border-brand-secondary flex flex-wrap gap-4 items-center justify-between">
            <div className="flex flex-wrap gap-3 items-center">
              <label htmlFor="region-select" className="text-sm font-semibold">
                Kraj:
              </label>
              <select
                id="region-select"
                value={selectedRegion}
                onChange={(e) => {
                  setSelectedRegion(e.target.value);
                  setActivePartnerId(null);
                }}
                className="border border-brand-secondary rounded-xl px-3.5 py-2 text-sm bg-white text-brand-dark focus:outline-none focus:border-brand-accent"
              >
                <option value="ALL">Všechny kraje</option>
                {Object.entries(regionNames).map(([code, label]) => (
                  <option key={code} value={code}>
                    {label}
                  </option>
                ))}
              </select>

              <div className="flex flex-wrap gap-2 sm:ml-2">
                {[
                  { id: "ALL", label: "Vše" },
                  { id: "STORES", label: "Prodejny" },
                  { id: "PLANTS", label: "Betonárny a aplikace" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSelectedType(tab.id)}
                    className={`px-3.5 py-2 rounded-xl text-sm font-medium transition cursor-pointer ${
                      selectedType === tab.id
                        ? "bg-brand-dark text-white"
                        : "bg-white/80 text-brand-dark border border-brand-secondary/60 hover:bg-white"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="text-sm text-brand-dark/80">
              Celkem partnerů: <strong>{filteredPartners.length}</strong>
            </div>
          </div>

          {/* Mapa + seznam */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 bg-white p-3 rounded-3xl border border-brand-secondary">
              <PartnersMap
                items={filteredPartners}
                activePartnerId={activePartnerId}
                onSelectPartner={setActivePartnerId}
              />
            </div>

            <div className="lg:col-span-5 bg-white rounded-3xl border border-brand-secondary p-5 max-h-[520px] overflow-y-auto space-y-3">
              {filteredPartners.map((item) => {
                const isSelected = item.id === activePartnerId;
                return (
                  <div
                    key={item.id}
                    onClick={() => setActivePartnerId(item.id)}
                    className={`p-4 rounded-2xl border cursor-pointer transition ${
                      isSelected
                        ? "border-brand-accent bg-brand-primary/60"
                        : "border-brand-secondary/50 hover:border-brand-accent/60 bg-[var(--color-brand-light)]/40"
                    }`}
                  >
                    <div className="font-semibold text-base text-brand-dark">
                      {item.company_name}
                    </div>
                    {item.branch_name && (
                      <div className="text-sm text-brand-dark/75">{item.branch_name}</div>
                    )}
                    <div className="text-xs text-brand-dark/65 mt-1">
                      {item.address ? `${item.address}, ` : ""}
                      {item.city}
                    </div>
                    {item.phone && (
                      <div className="text-xs mt-1.5 font-medium text-brand-dark">
                        Tel.: {item.phone}
                      </div>
                    )}
                    {item.category_note && (
                      <div className="text-[11px] mt-2 inline-block px-2.5 py-0.5 rounded-full bg-brand-accent/10 text-brand-accent font-medium">
                        {item.category_note}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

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