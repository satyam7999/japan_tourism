"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { AnimatePresence, motion } from "framer-motion";
import { Volume2, VolumeX, ArrowUpRight } from "lucide-react";
import { useSmoothScroll } from "@/components/ui/SmoothScrollProvider";

interface HeroNavbarProps {
  isMuted: boolean;
  onToggleAudio: () => void;
  activeSection?: string;
  onReturnToFilm?: () => void;
}

const NAV_LINKS = [
  { index: "01", label: "Explore Film", kanji: "序章", target: "#hero" },
  { index: "02", label: "Philosophy of Ma", kanji: "間", target: "#manifesto" },
  { index: "03", label: "Curated Regions", kanji: "地域", target: "#regions" },
  { index: "04", label: "Shiki · Seasons", kanji: "四季", target: "#seasons" },
  { index: "05", label: "Craft & Sanctuary", kanji: "匠", target: "#craft" },
  { index: "06", label: "Journey Curator", kanji: "旅程", target: "#journeys" },
];

export function HeroNavbar({
  isMuted,
  onToggleAudio,
  onReturnToFilm,
}: HeroNavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    if (!menuOpen || !menuRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".nav-stagger-item",
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.065,
          ease: "power3.out",
          delay: 0.12,
        }
      );
    }, menuRef);
    return () => ctx.revert();
  }, [menuOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menuOpen) setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const handleNavigate = (target: string) => {
    setMenuOpen(false);
    if (target === "#hero") {
      onReturnToFilm?.();
    }
    setTimeout(() => {
      scrollTo(target);
    }, 220);
  };

  return (
    <>
      {/* Architectural Framing Grid & Crosshair Reticles */}
      <div
        className="pointer-events-none fixed inset-0 z-30"
        aria-hidden="true"
      >
        {/* Top hairline */}
        <div className="absolute top-[72px] right-0 left-0 h-[1px] bg-white/[0.08]" />
        {/* Left & Right vertical architectural rails (desktop) */}
        <div className="absolute top-0 bottom-0 left-8 hidden w-[1px] bg-white/[0.08] lg:block" />
        <div className="absolute top-0 right-8 bottom-0 hidden w-[1px] bg-white/[0.08] lg:block" />

        {/* Upper-left + crosshair reticle */}
        <div className="absolute top-[63px] left-[23px] hidden h-[18px] w-[18px] items-center justify-center lg:flex">
          <span className="h-[1px] w-full bg-[#C8A97E]/50" />
          <span className="absolute h-full w-[1px] bg-[#C8A97E]/50" />
        </div>
        {/* Upper-right + crosshair reticle */}
        <div className="absolute top-[63px] right-[23px] hidden h-[18px] w-[18px] items-center justify-center lg:flex">
          <span className="h-[1px] w-full bg-[#C8A97E]/50" />
          <span className="absolute h-full w-[1px] bg-[#C8A97E]/50" />
        </div>
      </div>

      {/* Top Persistent Navigation Bar */}
      <header className="fixed top-0 right-0 left-0 z-40 flex h-[72px] items-center justify-between px-6 lg:px-14">
        {/* Top Left: Subtle Issue / Coordinates Stamp */}
        <div className="flex items-center gap-3">
          <span className="h-1.5 w-1.5 rounded-full bg-[#B83B2A]" />
          <span className="hidden font-mono text-[10px] tracking-[0.28em] text-[#9A9E9F] uppercase sm:inline">
            35.6762° N · 139.6503° E
          </span>
          <span className="font-mono text-[10px] tracking-[0.28em] text-[#9A9E9F] uppercase sm:hidden">
            NIPPON
          </span>
        </div>

        {/* Top Center: Wide-tracked J A P A N wordmark with Fuji SVG 'A' */}
        <button
          type="button"
          onClick={() => handleNavigate("#hero")}
          aria-label="Return to top — JAPAN"
          className="group absolute left-1/2 flex -translate-x-1/2 items-center gap-[0.35em] font-sans text-xs font-semibold tracking-[0.35em] text-[#F2EFE9] transition-colors hover:text-[#C8A97E] sm:text-sm"
        >
          <span>J</span>
          {/* Custom Mount Fuji SVG silhouette as letter A */}
          <svg
            viewBox="0 0 22 18"
            className="-ml-[0.18em] mr-[0.16em] h-[14px] w-[18px] overflow-visible"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M1 16.5 C5.2 15.8, 7.6 9.5, 9.4 3 L11 2.4 L12.6 3 C14.4 9.5, 16.8 15.8, 21 16.5"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M7.8 7.5 L9.7 8.8 L11 7.6 L12.3 8.8 L14.2 7.5"
              stroke="#C8A97E"
              strokeWidth="1.15"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>P</span>
          <svg
            viewBox="0 0 22 18"
            className="-ml-[0.18em] mr-[0.16em] h-[14px] w-[18px] overflow-visible"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M1 16.5 C5.2 15.8, 7.6 9.5, 9.4 3 L11 2.4 L12.6 3 C14.4 9.5, 16.8 15.8, 21 16.5"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M7.8 7.5 L9.7 8.8 L11 7.6 L12.3 8.8 L14.2 7.5"
              stroke="#C8A97E"
              strokeWidth="1.15"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>N</span>
        </button>

        {/* Top Right: Minimalist Two-Line Hamburger Trigger */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="group relative flex h-10 items-center gap-3 px-2 py-1 text-[#F2EFE9]"
        >
          <span className="hidden font-mono text-[10px] tracking-[0.28em] text-[#9A9E9F] transition-colors group-hover:text-[#F2EFE9] sm:inline">
            {menuOpen ? "CLOSE" : "INDEX"}
          </span>
          <div className="flex w-7 flex-col items-end justify-center gap-[6px]">
            <span
              className={`h-[1px] bg-[#F2EFE9] transition-all duration-300 ${
                menuOpen
                  ? "w-6 translate-y-[3.5px] rotate-45 bg-[#C8A97E]"
                  : "w-7 group-hover:bg-[#C8A97E]"
              }`}
            />
            <span
              className={`h-[1px] bg-[#F2EFE9] transition-all duration-300 ${
                menuOpen
                  ? "w-6 -translate-y-[3.5px] -rotate-45 bg-[#C8A97E]"
                  : "w-4 group-hover:w-7 group-hover:bg-[#C8A97E]"
              }`}
            />
          </div>
        </button>
      </header>

      {/* Bottom Right Fixed HUD: Vertical Social Links + Ambient Folk Audio Toggle */}
      <aside
        aria-label="Ambient audio and journal links"
        className="fixed right-5 bottom-6 z-40 flex flex-col items-center gap-5 lg:right-12"
      >
        {/* Minimalist vertical social stack (hidden on very small mobile to keep hero clean) */}
        <div className="hidden flex-col items-center gap-3.5 sm:flex">
          {[
            { label: "IG", title: "Instagram Journal", href: "#footer" },
            { label: "YT", title: "Expedition Films", href: "#footer" },
            { label: "AR", title: "Print Archive", href: "#footer" },
          ].map((soc) => (
            <a
              key={soc.label}
              href={soc.href}
              onClick={(e) => {
                e.preventDefault();
                scrollTo(soc.href);
              }}
              title={soc.title}
              className="font-mono text-[10px] tracking-[0.2em] text-[#9A9E9F] transition-colors hover:text-[#C8A97E]"
            >
              {soc.label}
            </a>
          ))}
          <span className="h-8 w-[1px] bg-white/15" />
        </div>

        {/* Ambient Folk Audio Toggle with animated soundwave bars */}
        <button
          type="button"
          onClick={onToggleAudio}
          aria-label={isMuted ? "Unmute ambient Japanese folk audio" : "Mute ambient audio"}
          className="group flex items-center gap-2.5 rounded-full border border-white/15 bg-[#0E1013]/80 px-3.5 py-2 backdrop-blur-md transition-all hover:border-[#C8A97E]/60"
        >
          <div className="flex h-3 items-end gap-[2.5px]" aria-hidden="true">
            {[0.45, 0.95, 0.65, 0.85].map((delay, idx) => (
              <span
                key={idx}
                className={`w-[2px] origin-bottom rounded-full transition-colors ${
                  isMuted ? "h-1.5 bg-[#9A9E9F]/60" : "h-3 bg-[#C8A97E]"
                }`}
                style={
                  !isMuted
                    ? {
                        animation: `soundBar ${0.7 + idx * 0.16}s ease-in-out ${
                          delay * 0.3
                        }s infinite`,
                      }
                    : undefined
                }
              />
            ))}
          </div>
          <span className="font-mono text-[10px] tracking-[0.2em] text-[#F2EFE9]/90">
            {isMuted ? "SOUND OFF" : "FOLK AUDIO"}
          </span>
          {isMuted ? (
            <VolumeX className="h-3.5 w-3.5 text-[#9A9E9F]" strokeWidth={1.25} />
          ) : (
            <Volume2 className="h-3.5 w-3.5 text-[#C8A97E]" strokeWidth={1.25} />
          )}
        </button>
      </aside>

      {/* Full-Screen Editorial Navigation Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            ref={menuRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#0E1013]/98 px-6 pt-24 pb-10 backdrop-blur-xl lg:px-20"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
          >
            {/* Overlay Top Bar with close */}
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-6 w-6 items-center justify-center border border-[#B83B2A]/80 font-serif text-[11px] text-[#B83B2A]">
                  日
                </span>
                <span className="font-mono text-[11px] tracking-[0.3em] text-[#9A9E9F] uppercase">
                  NIPPON — ECHOES OF STILLNESS · EDITION IV
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="font-mono text-xs tracking-[0.28em] text-[#F2EFE9] transition-colors hover:text-[#C8A97E]"
              >
                [ CLOSE ]
              </button>
            </div>

            {/* Staggered GSAP Editorial Links */}
            <nav className="my-auto grid gap-4 py-8 md:grid-cols-2 md:gap-x-16 md:gap-y-6">
              {NAV_LINKS.map((item) => (
                <button
                  key={item.index}
                  type="button"
                  onClick={() => handleNavigate(item.target)}
                  className="nav-stagger-item group flex items-baseline justify-between border-b border-white/[0.08] py-4 text-left transition-colors hover:border-[#C8A97E]/50"
                >
                  <div className="flex items-baseline gap-5">
                    <span className="font-mono text-xs tracking-[0.22em] text-[#C8A97E]">
                      {item.index}
                    </span>
                    <span className="font-serif text-3xl font-light tracking-tight text-[#F2EFE9] transition-transform duration-300 group-hover:translate-x-2 group-hover:text-[#C8A97E] sm:text-4xl lg:text-5xl">
                      {item.label}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-serif text-lg text-[#9A9E9F]/60">
                      {item.kanji}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-[#9A9E9F] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C8A97E]"
                      strokeWidth={1.25}
                    />
                  </div>
                </button>
              ))}
            </nav>

            {/* Overlay Footer */}
            <div className="flex flex-col justify-between gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center">
              <p className="font-mono text-[11px] tracking-[0.22em] text-[#9A9E9F]">
                CONCIERGE DESK · KYOTO & TOKYO ARCHIPELAGO CURATION
              </p>
              <div className="flex items-center gap-6 font-mono text-[11px] tracking-[0.22em] text-[#F2EFE9]/70">
                <span>47 PREFECTURES</span>
                <span className="text-[#C8A97E]">·</span>
                <span>SHINKANSEN NETWORK</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
