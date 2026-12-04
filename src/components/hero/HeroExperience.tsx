"use client";

import React, { useCallback, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Compass } from "lucide-react";
import { HERO_DESTINATIONS, type HeroDestination } from "@/data/japanData";
import { ElevationRidgeTimeline } from "@/components/hero/ElevationRidgeTimeline";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useSmoothScroll } from "@/components/ui/SmoothScrollProvider";

const TopographicCanvas = dynamic(
  () => import("@/components/canvas/TopographicCanvas"),
  { ssr: false }
);

interface HeroExperienceProps {
  activeDestIndex: number | null;
  onChangeDestIndex: (index: number | null) => void;
  isMuted: boolean;
  videoRef: React.RefObject<HTMLVideoElement | null>;
}

export function HeroExperience({
  activeDestIndex,
  onChangeDestIndex,
  isMuted,
  videoRef,
}: HeroExperienceProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const mediaParallaxRef = useRef<HTMLDivElement | null>(null);
  const touchStartX = useRef<number | null>(null);

  const { scrollTo } = useSmoothScroll();

  const isShowcase = activeDestIndex !== null;
  const activeDest: HeroDestination | null =
    activeDestIndex !== null ? HERO_DESTINATIONS[activeDestIndex] : null;

  // Keep HTML5 video muted property synchronized with toggle state
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
      if (!isMuted && videoRef.current.paused) {
        videoRef.current.play().catch(() => {});
      }
    }
  }, [isMuted, videoRef]);

  // Subtle GSAP mouse-parallax on State 0 atmospheric media
  useEffect(() => {
    const container = heroRef.current;
    const media = mediaParallaxRef.current;
    if (!container || !media) return;

    const ctx = gsap.context(() => {
      const handleMove = (e: MouseEvent) => {
        if (isShowcase) return;
        const { innerWidth, innerHeight } = window;
        const xNorm = (e.clientX / innerWidth - 0.5) * 2;
        const yNorm = (e.clientY / innerHeight - 0.5) * 2;

        gsap.to(media, {
          x: -xNorm * 18,
          y: -yNorm * 12,
          scale: 1.06,
          duration: 1.2,
          ease: "power2.out",
          overwrite: "auto",
        });
      };

      container.addEventListener("mousemove", handleMove, { passive: true });
      return () => container.removeEventListener("mousemove", handleMove);
    }, heroRef);

    return () => ctx.revert();
  }, [isShowcase]);

  // Keyboard navigation (Left / Right / Escape)
  const stepDestination = useCallback(
    (dir: -1 | 1) => {
      if (activeDestIndex === null) {
        onChangeDestIndex(dir === 1 ? 0 : HERO_DESTINATIONS.length - 1);
        return;
      }
      const next = activeDestIndex + dir;
      if (next < 0) {
        onChangeDestIndex(null);
      } else if (next >= HERO_DESTINATIONS.length) {
        onChangeDestIndex(0);
      } else {
        onChangeDestIndex(next);
      }
    },
    [activeDestIndex, onChangeDestIndex]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "ArrowRight") stepDestination(1);
      if (e.key === "ArrowLeft") stepDestination(-1);
      if (e.key === "Escape" && activeDestIndex !== null) {
        onChangeDestIndex(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeDestIndex, onChangeDestIndex, stepDestination]);

  // Touch swipe handlers for mobile showcase switching
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 55) {
      stepDestination(delta < 0 ? 1 : -1);
    }
  };

  const elevationRatio = activeDest
    ? Math.min(1, Math.max(0.15, activeDest.elevationMeters / 3776))
    : 0.4;

  return (
    <section
      id="hero"
      ref={heroRef}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative h-screen min-h-[680px] w-full overflow-hidden bg-[#0E1013]"
      aria-label="NIPPON — Echoes of Stillness Hero"
    >
      {/* STATE 0 LAYER: Full-Bleed Atmospheric Video & Backdrop */}
      <motion.div
        animate={{
          x: isShowcase ? "-12%" : "0%",
          opacity: isShowcase ? 0 : 1,
          scale: isShowcase ? 1.04 : 1,
        }}
        transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        className={`absolute inset-0 z-10 ${
          isShowcase ? "pointer-events-none" : "pointer-events-auto"
        }`}
      >
        {/* Parallax video wrapper (scale-105 prevents empty edges during mouse movement) */}
        <div
          ref={mediaParallaxRef}
          className="absolute inset-0 z-0 scale-105 will-change-transform"
        >
          <video
            ref={videoRef}
            src="/videos/japan-hero.mp4"
            autoPlay
            loop
            muted={isMuted}
            playsInline
            preload="auto"
            className="absolute inset-0 z-0 h-full w-full object-cover"
          />
        </div>

        {/* Vignette Gradient Overlays (top/bottom scrims keep navbar & single elevation ridge crisp) */}
        <div
          className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-[#0E1013]/75 via-transparent to-[#0E1013]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-52 bg-gradient-to-t from-[#0E1013] via-[#0E1013]/95 to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#0E1013]/65 via-transparent to-[#0E1013]/30"
          aria-hidden="true"
        />

        {/* Accessible page heading (visual centerpiece title is rendered in the hero film) */}
        <h1 className="sr-only">NIPPON — Echoes of Stillness</h1>

        {/* Left Intro Editorial Copy positioned cleanly inside padded viewport */}
        <div className="relative z-20 mx-auto flex h-full w-full max-w-[1440px] flex-col justify-end px-6 pt-24 pb-36 md:px-12 lg:px-16 lg:pb-40">
          <div className="max-w-[380px]">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[1px] w-7 bg-[#C8A97E]" />
              <span className="font-mono text-[10px] tracking-[0.28em] text-[#C8A97E] uppercase">
                ARCHIPELAGO ARCHIVE
              </span>
            </div>
            <p className="text-sm leading-relaxed font-light text-[#F2EFE9]/90 sm:text-[15px]">
              Across Japan’s volcanic peaks, ancient cedar forests, and tide-carved
              sanctuaries, silence becomes a living architecture. Trace four altitudes of
              timeless stillness below.
            </p>
            <div className="mt-5 flex items-center gap-4">
              <button
                type="button"
                onClick={() => onChangeDestIndex(0)}
                className="group inline-flex items-center gap-2.5 border border-white/25 bg-[#0E1013]/55 px-4 py-2 font-mono text-[10px] tracking-[0.25em] text-[#F2EFE9] uppercase backdrop-blur-sm transition-all hover:border-[#C8A97E] hover:text-[#C8A97E]"
              >
                <span>ENTER TOPOGRAPHY</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                  strokeWidth={1.25}
                />
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* STATES 01-04 LAYER: Interactive Obsidian Topographic Destination Showcase */}
      <AnimatePresence mode="wait">
        {isShowcase && activeDest && (
          <motion.div
            key="topographic-showcase-backdrop"
            initial={{ opacity: 0, x: "6%" }}
            animate={{ opacity: 1, x: "0%" }}
            exit={{ opacity: 0, x: "6%" }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 z-10 bg-[#0E1013]"
          >
            {/* Interactive Three.js Topographic Contour + Volumetric Mist Canvas */}
            <TopographicCanvas
              elevationRatio={elevationRatio}
              activeIndex={activeDestIndex ?? 0}
            />

            {/* Content Container */}
            <div className="relative z-20 mx-auto flex h-full max-w-[1440px] flex-col justify-center px-6 pt-20 pb-32 lg:px-20">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeDest.id}
                  initial={{ opacity: 0, x: 42 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -42 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12"
                >
                  {/* Left / Center: Giant Index + Depth-Breakout Visual Card with Drifting Mist */}
                  <div className="relative flex items-center justify-center lg:col-span-7">
                    {/* Giant Low-Opacity Background Numeral (01-04) */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-10 left-0 font-sans font-extrabold tracking-tighter text-[#F2EFE9]/[0.045] select-none sm:-top-16 sm:-left-4"
                      style={{ fontSize: "clamp(7rem, 19vw, 17rem)", lineHeight: 0.85 }}
                    >
                      {activeDest.index}
                    </span>

                    {/* Framed Landscape Card with Layered Mist Breaking Borders */}
                    <div className="relative mx-auto w-full max-w-[600px]">
                      {/* Subtle back-frame hairline */}
                      <div className="pointer-events-none absolute -inset-3 border border-white/[0.08]" />

                      <div className="relative aspect-[16/10] w-full overflow-hidden border border-white/15 bg-[#16191E] shadow-[0_32px_90px_rgba(0,0,0,0.75)]">
                        <EditorialImage
                          src={activeDest.image}
                          alt={`${activeDest.name}, ${activeDest.region}`}
                          priority
                          fallbackLabel={`${activeDest.index} · ${activeDest.name.toUpperCase()}`}
                          className="h-full w-full object-cover transition-transform duration-1000 hover:scale-105"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E1013]/70 via-transparent to-[#0E1013]/20" />

                        {/* Inner Card Telemetry Stamp */}
                        <div className="absolute bottom-4 left-4 flex items-center gap-3 bg-[#0E1013]/75 px-3 py-1.5 backdrop-blur-md">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#B83B2A]" />
                          <span className="font-mono text-[10px] tracking-[0.24em] text-[#F2EFE9]">
                            {activeDest.kanji} · {activeDest.elevation}
                          </span>
                        </div>
                      </div>

                      {/* Layered Drifting Mist / Cloud Effects breaking OUTSIDE top/side borders for 3D depth */}
                      <div
                        aria-hidden="true"
                        className="animate-mist-slow pointer-events-none -top-12 -right-10 -left-10 absolute h-28 rounded-full blur-2xl"
                        style={{
                          background:
                            "radial-gradient(ellipse at center, rgba(242,239,233,0.18) 0%, rgba(200,169,126,0.06) 45%, transparent 75%)",
                        }}
                      />
                      <div
                        aria-hidden="true"
                        className="animate-mist-reverse pointer-events-none -right-14 bottom-4 absolute h-32 w-56 rounded-full blur-2xl"
                        style={{
                          background:
                            "radial-gradient(ellipse at center, rgba(242,239,233,0.16) 0%, rgba(154,158,159,0.05) 50%, transparent 75%)",
                        }}
                      />
                      <div
                        aria-hidden="true"
                        className="animate-mist-slow pointer-events-none -bottom-8 -left-12 absolute h-24 w-64 rounded-full blur-xl"
                        style={{
                          background:
                            "radial-gradient(ellipse at center, rgba(200,169,126,0.14) 0%, transparent 72%)",
                        }}
                      />
                    </div>
                  </div>

                  {/* Right Side: Editorial Destination Panel */}
                  <div className="flex flex-col items-start lg:col-span-5">
                    <div className="mb-4 flex w-full items-center justify-between border-b border-white/10 pb-3">
                      <button
                        type="button"
                        onClick={() => onChangeDestIndex(null)}
                        className="group inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.26em] text-[#9A9E9F] uppercase transition-colors hover:text-[#C8A97E]"
                      >
                        <ArrowLeft
                          className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1"
                          strokeWidth={1.25}
                        />
                        <span>← BACK TO FILM</span>
                      </button>

                      <span className="font-mono text-[10px] tracking-[0.25em] text-[#C8A97E]">
                        NODE {activeDest.index} / 04
                      </span>
                    </div>

                    <div className="mb-2 flex items-center gap-3 font-mono text-[11px] tracking-[0.24em] text-[#C8A97E] uppercase">
                      <Compass className="h-3.5 w-3.5" strokeWidth={1.25} />
                      <span>{activeDest.elevation}</span>
                      <span className="text-white/25">·</span>
                      <span className="text-[#9A9E9F]">{activeDest.coordinates}</span>
                    </div>

                    <h2 className="font-serif text-4xl font-light tracking-tight text-[#F2EFE9] sm:text-5xl lg:text-6xl">
                      {activeDest.name}
                      <span className="block font-serif text-2xl italic text-[#9A9E9F] sm:text-3xl">
                        {activeDest.region}
                      </span>
                    </h2>

                    <p className="mt-5 max-w-md text-sm leading-relaxed font-light text-[#F2EFE9]/80 sm:text-[15px]">
                      {activeDest.story}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {activeDest.highlights.map((h) => (
                        <span
                          key={h}
                          className="border border-white/10 bg-[#16191E]/70 px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-[#9A9E9F]"
                        >
                          {h}
                        </span>
                      ))}
                    </div>

                    <div className="mt-7 flex flex-wrap items-center gap-4">
                      <MagneticButton
                        onClick={() => scrollTo("#regions")}
                        className="group inline-flex items-center gap-3 border border-[#C8A97E]/60 bg-transparent px-6 py-3 font-mono text-[11px] tracking-[0.26em] text-[#F2EFE9] uppercase transition-colors hover:bg-[#C8A97E] hover:text-[#0E1013]"
                      >
                        <span>EXPLORE REGION</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                          strokeWidth={1.25}
                        />
                      </MagneticButton>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => stepDestination(-1)}
                          aria-label="Previous destination"
                          className="flex h-10 w-10 items-center justify-center border border-white/15 text-[#9A9E9F] transition-colors hover:border-[#C8A97E] hover:text-[#F2EFE9]"
                        >
                          <ArrowLeft className="h-4 w-4" strokeWidth={1.25} />
                        </button>
                        <button
                          type="button"
                          onClick={() => stepDestination(1)}
                          aria-label="Next destination"
                          className="flex h-10 w-10 items-center justify-center border border-white/15 text-[#9A9E9F] transition-colors hover:border-[#C8A97E] hover:text-[#F2EFE9]"
                        >
                          <ArrowRight className="h-4 w-4" strokeWidth={1.25} />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Center Elevation Ridge Timeline (Persistent across Hero States) */}
      <div className="absolute right-0 bottom-5 left-0 z-30 flex justify-center sm:bottom-7">
        <ElevationRidgeTimeline
          destinations={HERO_DESTINATIONS}
          activeIndex={activeDestIndex}
          onSelect={(idx) => onChangeDestIndex(idx)}
        />
      </div>
    </section>
  );
}
