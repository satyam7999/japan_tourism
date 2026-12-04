"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp, ArrowRight } from "lucide-react";
import { useSmoothScroll } from "@/components/ui/SmoothScrollProvider";

export function EditorialFooter() {
  const { scrollTo } = useSmoothScroll();
  const [tokyoTime, setTokyoTime] = useState<string>("--:--:-- JST");
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState<
    "idle" | "error" | "subscribed"
  >("idle");

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Tokyo",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(new Date());
        setTokyoTime(`${formatted} JST`);
      } catch {
        setTokyoTime("TOKYO JST");
      }
    };
    updateClock();
    const id = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(id);
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail.trim())) {
      setNewsletterStatus("error");
      return;
    }
    setNewsletterStatus("subscribed");
    setNewsletterEmail("");
  };

  return (
    <footer
      id="footer"
      className="relative overflow-hidden border-t border-white/[0.08] bg-[#0E1013] px-6 pt-24 pb-12 lg:px-20"
    >
      {/* Topographic Contour Line SVG Backdrop */}
      <svg
        viewBox="0 0 1200 500"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.14]"
        fill="none"
        aria-hidden="true"
      >
        {[
          "M-60 420 Q280 280 560 360 T1260 220",
          "M-60 360 Q310 210 590 300 T1260 160",
          "M-60 300 Q340 140 620 240 T1260 100",
          "M-60 240 Q370 80 650 180 T1260 40",
          "M-60 480 Q240 350 530 420 T1260 290",
        ].map((d, i) => (
          <path
            key={i}
            d={d}
            stroke={i === 2 ? "rgba(200,169,126,0.35)" : "rgba(255,255,255,0.18)"}
            strokeWidth="1"
          />
        ))}
      </svg>

      <div className="relative z-10 mx-auto max-w-[1320px]">
        {/* Top Row: Live JST Time + Back to Top */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-8">
          <div className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#B83B2A]" />
            <span className="font-mono text-[11px] tracking-[0.26em] text-[#9A9E9F]">
              TOKYO LOCAL TIME ·{" "}
              <span className="text-[#F2EFE9] tabular-nums">{tokyoTime}</span>
            </span>
          </div>

          <button
            type="button"
            onClick={() => scrollTo("#hero")}
            className="group inline-flex items-center gap-2.5 border border-white/15 px-4 py-2 font-mono text-[10px] tracking-[0.25em] text-[#F2EFE9] uppercase transition-colors hover:border-[#C8A97E] hover:text-[#C8A97E]"
          >
            <span>ASCEND TO TOP</span>
            <ArrowUp
              className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5"
              strokeWidth={1.25}
            />
          </button>
        </div>

        {/* Clean 3-Column Navigation & Newsletter */}
        <div className="grid gap-12 py-16 md:grid-cols-12">
          {/* Column 1: Publication Note */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-6 w-6 items-center justify-center border border-[#B83B2A]/75 font-serif text-xs text-[#B83B2A]">
                日
              </span>
              <span className="font-mono text-[11px] tracking-[0.3em] text-[#C8A97E] uppercase">
                NIPPON ARCHIVE
              </span>
            </div>
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-[#9A9E9F]">
              An independent editorial publication dedicated to architectural stillness,
              volcanic topography, and unhurried journeys across Japan.
            </p>
          </div>

          {/* Column 2: Index Links */}
          <div className="grid grid-cols-2 gap-8 md:col-span-4">
            <div>
              <h3 className="font-mono text-[10px] tracking-[0.28em] text-[#9A9E9F] uppercase">
                CHAPTERS
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs text-[#F2EFE9]/80">
                {[
                  { label: "Topography", target: "#hero" },
                  { label: "Philosophy of Ma", target: "#manifesto" },
                  { label: "Curated Regions", target: "#regions" },
                  { label: "Four Seasons", target: "#seasons" },
                ].map((link) => (
                  <li key={link.label}>
                    <button
                      type="button"
                      onClick={() => scrollTo(link.target)}
                      className="transition-colors hover:text-[#C8A97E]"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[10px] tracking-[0.28em] text-[#9A9E9F] uppercase">
                CURATION
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs text-[#F2EFE9]/80">
                {[
                  { label: "Craft & Sanctuary", target: "#craft" },
                  { label: "7-Day Golden Route", target: "#journeys" },
                  { label: "10-Day Alps Trail", target: "#journeys" },
                  { label: "14-Day Deep Japan", target: "#journeys" },
                ].map((link) => (
                  <li key={link.label}>
                    <button
                      type="button"
                      onClick={() => scrollTo(link.target)}
                      className="transition-colors hover:text-[#C8A97E]"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 3: Minimalist Underline-Focus Newsletter */}
          <div className="md:col-span-4">
            <h3 className="font-mono text-[10px] tracking-[0.28em] text-[#9A9E9F] uppercase">
              SEASONAL DISPATCH
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-[#9A9E9F]">
              Quarterly field notes on sakura fronts, ryokan openings, and mountain passes.
            </p>
            <form onSubmit={handleSubscribe} noValidate className="mt-5">
              <div className="group relative flex items-center border-b border-white/20 pb-2 focus-within:border-[#C8A97E]">
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => {
                    setNewsletterEmail(e.target.value);
                    if (newsletterStatus !== "idle") setNewsletterStatus("idle");
                  }}
                  placeholder="Enter your email address"
                  aria-label="Email address for seasonal dispatch"
                  className="w-full bg-transparent text-xs text-[#F2EFE9] placeholder-[#9A9E9F]/50 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to seasonal dispatch"
                  className="ml-3 text-[#C8A97E] transition-transform hover:translate-x-1"
                >
                  <ArrowRight className="h-4 w-4" strokeWidth={1.25} />
                </button>
                <span className="pointer-events-none absolute right-0 -bottom-[1px] left-0 h-[1px] origin-left scale-x-0 bg-[#C8A97E] transition-transform duration-300 group-focus-within:scale-x-100" />
              </div>

              {newsletterStatus === "error" && (
                <p className="mt-2 font-mono text-[10px] text-[#B83B2A]">
                  Please provide a valid email address.
                </p>
              )}
              {newsletterStatus === "subscribed" && (
                <p className="mt-2 font-mono text-[10px] text-[#C8A97E]">
                  Registered for the next seasonal dispatch.
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Massive Display Typography */}
        <div className="border-t border-white/[0.08] pt-10">
          <h2
            className="w-full text-center font-sans font-extrabold tracking-[-0.04em] text-[#F2EFE9]/[0.09] select-none"
            style={{ fontSize: "clamp(2.6rem, 9.6vw, 9.5rem)", lineHeight: 0.92 }}
          >
            DISCOVER NIPPON
          </h2>
          <div className="mt-8 flex flex-col items-center justify-between gap-3 font-mono text-[10px] tracking-[0.22em] text-[#9A9E9F] sm:flex-row">
            <span>© {new Date().getFullYear()} NIPPON — ECHOES OF STILLNESS</span>
            <span>BUILT WITH PRECISION · KYOTO / TOKYO</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
