"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import { Thermometer, Sparkles, CalendarDays } from "lucide-react";
import { SEASONS_DATA, type SeasonData } from "@/data/japanData";
import { EditorialImage } from "@/components/ui/EditorialImage";

const SeasonalParticlesCanvas = dynamic(
  () => import("@/components/canvas/SeasonalParticlesCanvas"),
  { ssr: false }
);

export function SeasonsSection() {
  const [activeSeason, setActiveSeason] = useState<SeasonData>(SEASONS_DATA[0]);

  return (
    <section
      id="seasons"
      className="relative min-h-[820px] overflow-hidden border-t border-white/[0.08] bg-[#0E1013] px-6 py-24 sm:py-32 lg:px-20"
    >
      {/* Full-bleed cross-fading editorial backdrop */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeSeason.id}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 0.34, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute inset-0 z-0"
        >
          <EditorialImage
            src={activeSeason.image}
            alt={activeSeason.english}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0E1013] via-[#0E1013]/65 to-[#0E1013]" />
        </motion.div>
      </AnimatePresence>

      {/* Ambient Seasonal Tint Aura */}
      <motion.div
        aria-hidden="true"
        animate={{ background: `radial-gradient(circle at 68% 42%, ${activeSeason.glowRgba}, transparent 62%)` }}
        transition={{ duration: 0.9 }}
        className="pointer-events-none absolute inset-0 z-0"
      />

      {/* Three.js Seasonal Particle Layer */}
      <div className="pointer-events-none absolute inset-0 z-10">
        <SeasonalParticlesCanvas season={activeSeason.id} />
      </div>

      {/* Main Content */}
      <div className="relative z-20 mx-auto max-w-[1320px]">
        {/* Section Header + Season Switcher Tabs */}
        <div className="flex flex-col justify-between gap-8 border-b border-white/[0.1] pb-10 lg:flex-row lg:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-[#B83B2A]" />
              <span className="font-mono text-[10px] tracking-[0.3em] text-[#C8A97E] uppercase">
                04 · SHIKI · 四季
              </span>
            </div>
            <h2 className="font-serif text-4xl font-light tracking-tight text-[#F2EFE9] sm:text-5xl">
              Four Transformations of Light
            </h2>
          </div>

          {/* Season Selector Pills */}
          <div
            role="tablist"
            aria-label="Select Japanese season"
            className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap"
          >
            {SEASONS_DATA.map((season) => {
              const isSelected = season.id === activeSeason.id;
              return (
                <button
                  key={season.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveSeason(season)}
                  className={`relative flex items-center gap-3 border px-4 py-3 text-left transition-all duration-300 ${
                    isSelected
                      ? "border-[#C8A97E]/70 bg-[#16191E]/85 text-[#F2EFE9]"
                      : "border-white/10 bg-[#0E1013]/50 text-[#9A9E9F] hover:border-white/25 hover:text-[#F2EFE9]"
                  }`}
                >
                  <span
                    className="font-serif text-xl"
                    style={{ color: isSelected ? season.accentHex : undefined }}
                  >
                    {season.kanji}
                  </span>
                  <div>
                    <span className="block font-mono text-[10px] tracking-[0.22em] uppercase">
                      {season.romaji}
                    </span>
                    <span className="block text-[11px] opacity-75">
                      {season.english.split("·")[1]?.trim()}
                    </span>
                  </div>
                  {isSelected && (
                    <motion.span
                      layoutId="activeSeasonIndicator"
                      className="absolute right-0 bottom-0 left-0 h-[2px]"
                      style={{ backgroundColor: season.accentHex }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Season Editorial Canvas */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSeason.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mt-12 grid items-center gap-10 lg:grid-cols-12 lg:gap-14"
          >
            {/* Left: Framed Editorial Image + Kanji Watermark */}
            <div className="relative lg:col-span-6">
              <div className="relative aspect-[16/11] w-full overflow-hidden border border-white/15 bg-[#16191E]">
                <EditorialImage
                  src={activeSeason.image}
                  alt={activeSeason.english}
                  fallbackLabel={`${activeSeason.kanji} · ${activeSeason.romaji.toUpperCase()}`}
                  className="h-full w-full object-cover transition-transform duration-1000 hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E1013]/80 via-transparent to-transparent" />

                <div className="absolute bottom-5 left-5 flex items-center gap-3">
                  <span
                    className="font-serif text-4xl font-light"
                    style={{ color: activeSeason.accentHex }}
                  >
                    {activeSeason.kanji}
                  </span>
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.25em] text-[#F2EFE9]/75 uppercase">
                      {activeSeason.motif}
                    </p>
                    <p className="font-serif text-xl text-[#F2EFE9]">
                      {activeSeason.english}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Poetic Line, Highlights, Festivals, Temperature */}
            <div className="flex flex-col lg:col-span-6">
              <p
                className="font-serif text-2xl leading-snug font-light italic sm:text-3xl"
                style={{ color: activeSeason.accentHex }}
              >
                “{activeSeason.poeticLine}”
              </p>

              <p className="mt-5 text-sm leading-relaxed font-light text-[#F2EFE9]/80 sm:text-[15px]">
                {activeSeason.description}
              </p>

              {/* Climate & Months Badges */}
              <div className="mt-7 grid grid-cols-2 gap-4 border-y border-white/10 py-5">
                <div className="flex items-start gap-3">
                  <Thermometer
                    className="mt-0.5 h-4 w-4 shrink-0"
                    style={{ color: activeSeason.accentHex }}
                    strokeWidth={1.25}
                  />
                  <div>
                    <span className="block font-mono text-[10px] tracking-[0.2em] text-[#9A9E9F] uppercase">
                      AVG TEMPERATURE
                    </span>
                    <span className="mt-1 block font-mono text-xs text-[#F2EFE9]">
                      {activeSeason.avgTemp}
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CalendarDays
                    className="mt-0.5 h-4 w-4 shrink-0"
                    style={{ color: activeSeason.accentHex }}
                    strokeWidth={1.25}
                  />
                  <div>
                    <span className="block font-mono text-[10px] tracking-[0.2em] text-[#9A9E9F] uppercase">
                      SEASONAL WINDOW
                    </span>
                    <span className="mt-1 block font-mono text-xs text-[#F2EFE9]">
                      {activeSeason.months}
                    </span>
                  </div>
                </div>
              </div>

              {/* Highlights & Signature Festivals */}
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <div>
                  <span className="font-mono text-[10px] tracking-[0.24em] text-[#9A9E9F] uppercase">
                    CURATED EXPERIENCES
                  </span>
                  <ul className="mt-3 space-y-2">
                    {activeSeason.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-[#F2EFE9]/80"
                      >
                        <span
                          className="mt-1.5 h-1 w-1 shrink-0 rounded-full"
                          style={{ backgroundColor: activeSeason.accentHex }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <span className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.24em] text-[#9A9E9F] uppercase">
                    <Sparkles className="h-3 w-3 text-[#C8A97E]" strokeWidth={1.25} />
                    SIGNATURE FESTIVALS
                  </span>
                  <ul className="mt-3 space-y-2">
                    {activeSeason.festivals.map((fest) => (
                      <li
                        key={fest}
                        className="border border-white/[0.08] bg-[#16191E]/65 px-3 py-2 text-xs text-[#F2EFE9]/85"
                      >
                        {fest}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
