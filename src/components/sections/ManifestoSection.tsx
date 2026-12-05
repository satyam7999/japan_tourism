"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MANIFESTO_CONTENT } from "@/data/japanData";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function ManifestoSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray<HTMLElement>(".ma-word");
      if (words.length > 0) {
        gsap.fromTo(
          words,
          { color: "#3A3D42" },
          {
            color: "#F2EFE9",
            stagger: 0.04,
            ease: "none",
            scrollTrigger: {
              trigger: ".ma-manifesto-block",
              start: "top 76%",
              end: "bottom 42%",
              scrub: 0.85,
            },
          }
        );
      }

      gsap.fromTo(
        ".ma-pillar",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.14,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".ma-pillars-grid",
            start: "top 82%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="manifesto"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-white/[0.08] bg-[#0E1013] px-6 py-28 sm:py-36 lg:px-20 lg:py-44"
    >
      {/* Subtle vertical Japanese calligraphy watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-14 right-6 flex flex-col items-center gap-4 opacity-[0.055] select-none lg:right-20"
      >
        <span className="writing-vertical font-serif text-6xl tracking-[0.22em] text-[#F2EFE9] sm:text-7xl lg:text-8xl">
          {MANIFESTO_CONTENT.watermark}
        </span>
        <span className="writing-vertical font-mono text-[10px] tracking-[0.35em] text-[#C8A97E] uppercase">
          {MANIFESTO_CONTENT.watermarkTranslation}
        </span>
      </div>

      <div className="relative z-10 mx-auto max-w-[1220px]">
        {/* Section Eyebrow */}
        <div className="mb-12 flex items-center gap-4">
          <span className="h-1.5 w-1.5 rounded-full bg-[#B83B2A]" />
          <span className="font-mono text-[11px] tracking-[0.32em] text-[#C8A97E] uppercase">
            {MANIFESTO_CONTENT.eyebrow}
          </span>
          <span className="h-[1px] w-16 bg-white/10" />
        </div>

        {/* GSAP Word-by-Word Scrub Reveal Manifesto */}
        <div className="ma-manifesto-block max-w-4xl space-y-8">
          {MANIFESTO_CONTENT.sentences.map((sentence, sIdx) => (
            <p
              key={sIdx}
              className="font-serif text-[clamp(1.65rem,3.3vw,2.95rem)] leading-[1.32] font-light tracking-[-0.01em]"
            >
              {sentence.split(" ").map((word, wIdx) => (
                <span
                  key={`${sIdx}-${wIdx}`}
                  className="ma-word mr-[0.28em] inline-block text-[#3A3D42]"
                >
                  {word}
                </span>
              ))}
            </p>
          ))}
        </div>

        {/* 3 Minimal Stat Pillars */}
        <div className="ma-pillars-grid mt-20 grid gap-8 border-t border-white/[0.08] pt-12 sm:grid-cols-3 lg:mt-28 lg:gap-12">
          {MANIFESTO_CONTENT.pillars.map((pillar) => (
            <div
              key={pillar.label}
              className="ma-pillar flex flex-col justify-between border-l border-white/[0.08] pl-6"
            >
              <div>
                <span className="font-serif text-4xl font-light text-[#C8A97E] sm:text-5xl">
                  {pillar.value}
                </span>
                <h3 className="mt-2 font-mono text-xs tracking-[0.26em] text-[#F2EFE9] uppercase">
                  {pillar.label}
                </h3>
              </div>
              <p className="mt-3 max-w-[260px] text-xs leading-relaxed text-[#9A9E9F]">
                {pillar.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
