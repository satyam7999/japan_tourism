"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Compass, Train, Calendar, X } from "lucide-react";
import { CURATED_REGIONS, type CuratedRegion } from "@/data/japanData";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { MagneticButton } from "@/components/ui/MagneticButton";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function RegionsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [selectedRegion, setSelectedRegion] = useState<CuratedRegion | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const ctx = gsap.context(() => {
        const cards = gsap.utils.toArray<HTMLElement>(".region-card");
        const getScrollAmount = () =>
          Math.max(0, track.scrollWidth - window.innerWidth + 120);

        const skewSetter = gsap.quickTo(cards, "skewX", {
          duration: 0.45,
          ease: "power2.out",
        });

        gsap.to(track, {
          x: () => -getScrollAmount(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${getScrollAmount()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const velocity = self.getVelocity();
              const clampedSkew = gsap.utils.clamp(-4, 4, velocity / -420);
              skewSetter(clampedSkew);
            },
            onScrubComplete: () => {
              skewSetter(0);
            },
          },
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedRegion(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <section
        id="regions"
        ref={sectionRef}
        className="relative overflow-hidden border-t border-white/[0.08] bg-[#0E1013] py-20 md:flex md:h-screen md:flex-col md:justify-center md:py-0"
      >
        {/* Header Row */}
        <div className="mx-auto mb-10 flex w-full max-w-[1440px] flex-col justify-between gap-4 px-6 md:mb-8 lg:flex-row lg:items-end lg:px-20">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[1px] w-7 bg-[#C8A97E]" />
              <span className="font-mono text-[10px] tracking-[0.3em] text-[#C8A97E] uppercase">
                03 · CURATED REGIONS
              </span>
            </div>
            <h2 className="font-serif text-4xl font-light tracking-tight text-[#F2EFE9] sm:text-5xl">
              Five Sanctuaries of Stillness
            </h2>
          </div>

          <p className="max-w-sm text-xs leading-relaxed text-[#9A9E9F] sm:text-sm">
            Scroll horizontally through five distinct provinces — select any sanctuary to
            inspect rail links, seasonal windows, and private notes.
          </p>
        </div>

        {/* Horizontal Gallery Track (Pinned on >= 768px, Swipeable Flex on Mobile) */}
        <div
          ref={trackRef}
          className="flex gap-6 overflow-x-auto px-6 pb-4 md:w-max md:overflow-visible md:px-20 md:pb-0"
        >
          {CURATED_REGIONS.map((region) => (
            <article
              key={region.id}
              onClick={() => setSelectedRegion(region)}
              data-cursor-text="VIEW"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedRegion(region);
                }
              }}
              className="region-card group relative flex w-[84vw] shrink-0 flex-col justify-between border border-white/[0.08] bg-[#16191E]/60 p-4 transition-colors duration-500 hover:border-[#C8A97E]/45 sm:w-[430px] lg:w-[460px] lg:p-5"
            >
              {/* Image Container */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0E1013]">
                <EditorialImage
                  src={region.image}
                  alt={`${region.name} — ${region.epithet}`}
                  fallbackLabel={`${region.index} · ${region.name.toUpperCase()}`}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E1013]/80 via-transparent to-transparent" />

                {/* Top Badge */}
                <div className="absolute top-3 right-3 left-3 flex items-center justify-between">
                  <span className="bg-[#0E1013]/75 px-2.5 py-1 font-mono text-[10px] tracking-[0.22em] text-[#C8A97E] backdrop-blur-sm">
                    {region.index}
                  </span>
                  <span className="font-serif text-lg text-[#F2EFE9]/85 drop-shadow">
                    {region.kanji}
                  </span>
                </div>

                {/* Bottom Coordinates */}
                <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-[0.18em] text-[#F2EFE9]/80">
                    {region.coordinates}
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-[#0E1013]/60 text-[#F2EFE9] transition-all duration-300 group-hover:border-[#C8A97E] group-hover:bg-[#C8A97E] group-hover:text-[#0E1013]">
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.25} />
                  </span>
                </div>
              </div>

              {/* Card Editorial Text */}
              <div className="mt-5 flex flex-col justify-between gap-3">
                <div className="flex items-baseline justify-between">
                  <h3 className="font-serif text-2xl font-light text-[#F2EFE9] sm:text-3xl">
                    {region.name}
                  </h3>
                  <span className="font-mono text-[10px] tracking-[0.22em] text-[#C8A97E] uppercase">
                    {region.epithet}
                  </span>
                </div>
                <p className="line-clamp-2 text-xs leading-relaxed text-[#9A9E9F] sm:text-[13px]">
                  {region.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Slide-Over Region Detail Drawer */}
      <AnimatePresence>
        {selectedRegion && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex justify-end bg-[#0E1013]/75 backdrop-blur-sm"
            onClick={() => setSelectedRegion(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedRegion.name} region details`}
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-white/10 bg-[#16191E] p-6 sm:p-10"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div className="flex items-center gap-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#B83B2A]" />
                  <span className="font-mono text-[11px] tracking-[0.26em] text-[#C8A97E] uppercase">
                    REGION {selectedRegion.index} · {selectedRegion.kanji}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedRegion(null)}
                  aria-label="Close region drawer"
                  className="flex h-9 w-9 items-center justify-center border border-white/15 text-[#F2EFE9] transition-colors hover:border-[#C8A97E] hover:text-[#C8A97E]"
                >
                  <X className="h-4 w-4" strokeWidth={1.25} />
                </button>
              </div>

              {/* Hero Image */}
              <div className="relative mt-6 aspect-[16/10] w-full overflow-hidden border border-white/10">
                <EditorialImage
                  src={selectedRegion.image}
                  alt={selectedRegion.name}
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Title & Coordinates */}
              <div className="mt-6">
                <span className="font-mono text-[10px] tracking-[0.26em] text-[#C8A97E] uppercase">
                  {selectedRegion.epithet}
                </span>
                <h3 className="mt-1 font-serif text-4xl font-light text-[#F2EFE9]">
                  {selectedRegion.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#F2EFE9]/80">
                  {selectedRegion.description}
                </p>
              </div>

              {/* Practical Metrics Grid */}
              <div className="mt-7 grid gap-3 border-y border-white/10 py-5 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <Calendar className="mt-0.5 h-4 w-4 text-[#C8A97E]" strokeWidth={1.25} />
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.2em] text-[#9A9E9F] uppercase">
                      Best Window
                    </p>
                    <p className="mt-1 text-xs text-[#F2EFE9]">
                      {selectedRegion.bestTime}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Train className="mt-0.5 h-4 w-4 text-[#C8A97E]" strokeWidth={1.25} />
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.2em] text-[#9A9E9F] uppercase">
                      Shinkansen Access
                    </p>
                    <p className="mt-1 text-xs text-[#F2EFE9]">
                      {selectedRegion.shinkansenTime}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 sm:col-span-2">
                  <Compass className="mt-0.5 h-4 w-4 text-[#C8A97E]" strokeWidth={1.25} />
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.2em] text-[#9A9E9F] uppercase">
                      Coordinates & Elevation
                    </p>
                    <p className="mt-1 font-mono text-xs text-[#F2EFE9]">
                      {selectedRegion.coordinates} · {selectedRegion.elevation}
                    </p>
                  </div>
                </div>
              </div>

              {/* Curated Highlights */}
              <div className="mt-6">
                <h4 className="font-mono text-[10px] tracking-[0.26em] text-[#9A9E9F] uppercase">
                  CURATED HIGHLIGHTS
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {selectedRegion.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-[#F2EFE9]/85"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#C8A97E]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Architectural Sanctuary Note */}
              <div className="mt-7 border border-[#C8A97E]/25 bg-[#0E1013]/60 p-4">
                <p className="font-mono text-[10px] tracking-[0.22em] text-[#C8A97E] uppercase">
                  SANCTUARY NOTE
                </p>
                <p className="mt-2 font-serif text-base italic text-[#F2EFE9]/85">
                  “{selectedRegion.sanctuaryNote}”
                </p>
              </div>

              <div className="mt-auto pt-8">
                <MagneticButton
                  onClick={() => setSelectedRegion(null)}
                  className="w-full border border-[#C8A97E]/60 py-3.5 font-mono text-[11px] tracking-[0.26em] text-[#F2EFE9] uppercase transition-colors hover:bg-[#C8A97E] hover:text-[#0E1013]"
                >
                  RETURN TO ARCHIPELAGO
                </MagneticButton>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
