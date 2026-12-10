"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { realizations } from "@/data/realizations";

export default function VideoAndPhotosPage() {
  const [selectedApp, setSelectedApp] = useState("ALL");

  // Stav pro zvětšenou fotku v lightboxu: { items: [...], index: 0 }
  const [lightbox, setLightbox] = useState(null);

  const applications = useMemo(() => {
    const unique = Array.from(
      new Set(realizations.map((r) => r.application).filter(Boolean))
    );
    return unique;
  }, []);

  const filteredRealizations = useMemo(() => {
    return realizations.filter((item) => {
      if (selectedApp !== "ALL" && item.application !== selectedApp) return false;
      return true;
    });
  }, [selectedApp]);

  // Ovládání lightboxu klávesnicí (Esc, šipky)
  useEffect(() => {
    if (!lightbox) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setLightbox(null);
      } else if (e.key === "ArrowRight") {
        setLightbox((prev) =>
          prev
            ? { ...prev, index: (prev.index + 1) % prev.items.length }
            : null
        );
      } else if (e.key === "ArrowLeft") {
        setLightbox((prev) =>
          prev
            ? {
                ...prev,
                index: (prev.index - 1 + prev.items.length) % prev.items.length,
              }
            : null
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightbox]);

  const activePhoto =
    lightbox && lightbox.items[lightbox.index] ? lightbox.items[lightbox.index] : null;

  return (
    <div className="w-full flex flex-col bg-[var(--color-brand-light)] text-brand-dark">
      {/* 1. SEKCE: Hlavička stránky */}
      <section className="w-full bg-[var(--color-brand-light)] border-b border-brand-secondary py-16 md:py-24">
        <div className="max-w-[1400px] mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-accent/10 border border-brand-accent/25 text-brand-accent text-xs md:text-sm font-semibold uppercase tracking-wider w-fit mb-5 mx-auto">
            <span>Realizace</span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl md:text-[52px] font-bold text-brand-accent tracking-tight mb-4 uppercase leading-tight">
            Videa a fotografie
          </h1>

          <p className="text-lg md:text-xl text-brand-dark/80 max-w-2xl mx-auto">
            Ukázky našich realizací a aplikací izolačních materiálů.
            
          </p>
        </div>
      </section>

      {/* 2. SEKCE: Filtr podle aplikace a seznam realizací */}
      <section className="w-full py-12">
        <div className="max-w-7xl mx-auto px-6 w-full space-y-8">
          {/* Filtrační lišta */}
          {applications.length > 0 && (
            <div className="bg-brand-primary p-5 rounded-2xl border border-brand-secondary flex flex-wrap gap-4 items-center justify-between">
              <div className="flex flex-wrap gap-2 items-center">
                <button
                  type="button"
                  onClick={() => setSelectedApp("ALL")}
                  className={`px-3.5 py-2 rounded-xl text-sm font-medium transition cursor-pointer ${
                    selectedApp === "ALL"
                      ? "bg-brand-dark text-white"
                      : "bg-white/80 text-brand-dark border border-brand-secondary/60 hover:bg-white"
                  }`}
                >
                  Vše
                </button>
                {applications.map((app) => (
                  <button
                    key={app}
                    type="button"
                    onClick={() => setSelectedApp(app)}
                    className={`px-3.5 py-2 rounded-xl text-sm font-medium transition cursor-pointer ${
                      selectedApp === app
                        ? "bg-brand-dark text-white"
                        : "bg-white/80 text-brand-dark border border-brand-secondary/60 hover:bg-white"
                    }`}
                  >
                    Aplikace {app}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Karty realizací */}
          <div className="space-y-8">
            {filteredRealizations.map((item) => (
              <article
                key={item.id}
                className="bg-white rounded-3xl border border-brand-secondary p-6 md:p-8 space-y-6"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap gap-2">
                    {item.region && (
                      <span className="inline-block px-3 py-1 rounded-full bg-brand-accent/10 text-brand-accent text-xs font-semibold">
                        {item.region}
                      </span>
                    )}
                    {item.application && (
                      <span className="inline-block px-3 py-1 rounded-full bg-brand-primary text-brand-dark border border-brand-secondary text-xs font-semibold">
                        Aplikace {item.application}
                      </span>
                    )}
                  </div>

                  <h2 className="font-display text-2xl font-bold text-brand-dark">
                    {item.title}
                  </h2>

                  {item.summary && (
                    <p className="text-brand-dark/80 max-w-3xl leading-relaxed">
                      {item.summary}
                    </p>
                  )}
                </div>

                {/* Volitelný přehrávač videa – zobrazí se, jakmile doplníš videoUrl */}
                {item.videoUrl && (
                  <div className="rounded-2xl overflow-hidden border border-brand-secondary bg-black max-w-3xl">
                    <video
                      src={item.videoUrl}
                      poster={item.videoPoster || undefined}
                      controls
                      preload="metadata"
                      className="w-full max-h-[420px] object-cover"
                    />
                  </div>
                )}

                {/* Vodorovná lišta fotografií */}
                {item.photos && item.photos.length > 0 && (
                  <div className="space-y-2">
                    <div className="text-xs font-semibold uppercase tracking-wider text-brand-dark/60">
                      Fotografie z realizace (kliknutím zvětšíte)
                    </div>

                    <div className="flex gap-4 overflow-x-auto pb-3">
                      {item.photos.map((photo, index) => (
                        <button
                          key={`${item.id}-${photo.src}-${index}`}
                          type="button"
                          onClick={() =>
                            setLightbox({ items: item.photos, index })
                          }
                          className="group relative shrink-0 w-64 sm:w-72 h-44 sm:h-48 rounded-2xl overflow-hidden border border-brand-secondary/60 bg-brand-primary/30 text-left cursor-pointer focus:outline-none focus:border-brand-accent"
                        >
                          <img
                            src={photo.src}
                            alt={photo.alt || item.title}
                            loading="lazy"
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </article>
            ))}

            {filteredRealizations.length === 0 && (
              <div className="bg-white rounded-3xl border border-brand-secondary p-8 text-center text-brand-dark/75">
                Pro zvolenou aplikaci zatím nejsou žádné realizace.
              </div>
            )}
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

      {/* MODÁLNÍ OKNO (LIGHTBOX) PRO ZVĚTŠENÍ FOTOGRAFIE */}
      {activePhoto && lightbox && (
        <div
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-[1200] bg-black/85 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-black/10">
              <div className="text-sm font-medium text-brand-dark truncate pr-4">
                {activePhoto.caption || activePhoto.alt}
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                className="px-3 py-1 rounded-lg bg-black/5 hover:bg-black/10 text-sm font-semibold cursor-pointer"
              >
                Zavřít ✕
              </button>
            </div>

            <div className="relative bg-black flex items-center justify-center max-h-[75vh]">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt || ""}
                className="max-h-[75vh] w-auto max-w-full object-contain"
              />

              {lightbox.items.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox((prev) =>
                        prev
                          ? {
                              ...prev,
                              index:
                                (prev.index - 1 + prev.items.length) %
                                prev.items.length,
                            }
                          : null
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-black font-bold flex items-center justify-center shadow cursor-pointer"
                    aria-label="Předchozí fotografie"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox((prev) =>
                        prev
                          ? {
                              ...prev,
                              index: (prev.index + 1) % prev.items.length,
                            }
                          : null
                      )
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-black font-bold flex items-center justify-center shadow cursor-pointer"
                    aria-label="Další fotografie"
                  >
                    ›
                  </button>
                </>
              )}
            </div>

            <div className="px-4 py-2.5 text-xs text-brand-dark/65 flex justify-between bg-[var(--color-brand-light)]">
              <span>{activePhoto.alt}</span>
              <span>
                {lightbox.index + 1} / {lightbox.items.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}