"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CRAFT_PILLARS } from "@/data/japanData";
import { EditorialImage } from "@/components/ui/EditorialImage";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function CraftBentoSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".bento-tile",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.14,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".bento-grid",
            start: "top 80%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleTileMove = (e: React.MouseEvent<HTMLElement>) => {
    const card = e.currentTarget;
    const img = card.querySelector(".bento-parallax-img") as HTMLElement | null;
    if (!img) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    gsap.to(img, {
      x: -x * 16,
      y: -y * 12,
      scale: 1.07,
      duration: 0.7,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  const handleTileLeave = (e: React.MouseEvent<HTMLElement>) => {
    const img = e.currentTarget.querySelector(
      ".bento-parallax-img"
    ) as HTMLElement | null;
    if (!img) return;
    gsap.to(img, {
      x: 0,
      y: 0,
      scale: 1.02,
      duration: 0.8,
      ease: "power3.out",
      overwrite: "auto",
    });
  };

  return (
    <section
      id="craft"
      ref={sectionRef}
      className="relative border-t border-white/[0.08] bg-[#0E1013] px-6 py-24 sm:py-32 lg:px-20"
    >
      <div className="mx-auto max-w-[1320px]">
        {/* Section Heading */}
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[1px] w-7 bg-[#C8A97E]" />
              <span className="font-mono text-[10px] tracking-[0.3em] text-[#C8A97E] uppercase">
                05 · CRAFT, CUISINE & SANCTUARY
              </span>
            </div>
            <h2 className="font-serif text-4xl font-light tracking-tight text-[#F2EFE9] sm:text-5xl">
              Four Disciplines of Living Form
            </h2>
          </div>

          <p className="max-w-md text-xs leading-relaxed text-[#9A9E9F] sm:text-sm">
            Every detail of Japanese hospitality—whether a steamed cedar bath, a
            knife-cut sashimi slice, or a concrete light well—honors material honesty.
          </p>
        </div>

        {/* Asymmetric Architectural Bento Grid */}
        <div className="bento-grid grid gap-5 md:grid-cols-12">
          {CRAFT_PILLARS.map((pillar, index) => {
            const isTall = index === 0;
            const isWide = index === 3;
            return (
              <article
                key={pillar.id}
                onMouseMove={handleTileMove}
                onMouseLeave={handleTileLeave}
                className={`bento-tile group relative overflow-hidden border border-white/[0.08] bg-[#16191E] ${pillar.spanClass} ${
                  isTall
                    ? "min-h-[420px] md:min-h-[540px]"
                    : isWide
                    ? "min-h-[320px] md:min-h-[340px]"
                    : "min-h-[260px]"
                }`}
              >
                {/* Background Image with subtle hover depth parallax */}
                <div className="absolute inset-0 overflow-hidden">
                  <EditorialImage
                    src={pillar.image}
                    alt={pillar.title}
                    fallbackLabel={`${pillar.index} · ${pillar.title.toUpperCase()}`}
                    className="bento-parallax-img h-full w-full scale-[1.02] object-cover opacity-55 brightness-[0.82] transition-opacity duration-500 group-hover:opacity-70"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E1013] via-[#0E1013]/55 to-[#0E1013]/20" />
                </div>

                {/* Content Layer */}
                <div
                  className={`relative z-10 flex h-full flex-col justify-between p-6 sm:p-8 ${
                    isWide ? "md:flex-row md:items-end md:gap-12" : ""
                  }`}
                >
                  <div className="flex w-full items-start justify-between">
                    <span className="font-mono text-[10px] tracking-[0.26em] text-[#C8A97E]">
                      {pillar.index} · {pillar.subtitle.toUpperCase()}
                    </span>
                    <span className="font-serif text-xl text-[#F2EFE9]/40 transition-colors group-hover:text-[#C8A97E]/80">
                      {pillar.kanji}
                    </span>
                  </div>

                  <div className={isWide ? "mt-8 md:mt-0 md:max-w-2xl" : "mt-10"}>
                    <h3 className="font-serif text-3xl font-light text-[#F2EFE9] sm:text-4xl">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 max-w-xl text-xs leading-relaxed text-[#F2EFE9]/80 sm:text-sm">
                      {pillar.description}
                    </p>
                    <p className="mt-4 border-t border-white/10 pt-3 font-mono text-[10px] tracking-[0.18em] text-[#C8A97E]/90">
                      {pillar.detail}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
