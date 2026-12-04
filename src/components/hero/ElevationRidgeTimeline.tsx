"use client";

import React from "react";
import { motion } from "framer-motion";
import type { HeroDestination } from "@/data/japanData";

interface ElevationRidgeTimelineProps {
  destinations: HeroDestination[];
  activeIndex: number | null; // null = State 0 (Film)
  onSelect: (index: number) => void;
}

export function ElevationRidgeTimeline({
  destinations,
  activeIndex,
  onSelect,
}: ElevationRidgeTimelineProps) {
  // SVG coordinate space 900x100
  // Points match ridgeX, ridgeY from japanData.ts
  const ridgePath =
    "M 20 82 L 92 64 L 140 22 L 195 56 L 265 74 L 340 64 L 420 72 L 490 54 L 550 36 L 625 60 L 690 70 L 760 52 L 830 72 L 880 82";

  const activeDest = activeIndex !== null ? destinations[activeIndex] : null;
  const activeProgress =
    activeIndex !== null ? (activeDest?.ridgeX ?? 20) / 900 : 0;

  return (
    <div className="relative mx-auto w-full max-w-[760px] px-4 select-none">
      {/* Subtle Active Readout Above Ridge */}
      <div className="mb-1 flex items-center justify-between font-mono text-[10px] tracking-[0.26em] text-[#9A9E9F] uppercase">
        <span>
          {activeDest
            ? `${activeDest.index} — ${activeDest.name.toUpperCase()}`
            : "ELEVATION PROFILE · SELECT NODE 01—04"}
        </span>
        <span className="text-[#C8A97E]">
          {activeDest ? `${activeDest.elevation} ASL` : "00 — FILM"}
        </span>
      </div>

      {/* Interactive SVG Mountain Ridge Polyline */}
      <div className="relative h-[86px] w-full">
        <svg
          viewBox="0 0 900 100"
          className="h-full w-full overflow-visible"
          preserveAspectRatio="none"
          aria-label="Mountain elevation timeline"
        >
          <defs>
            <linearGradient id="ridgeFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(200,169,126,0.16)" />
              <stop offset="100%" stopColor="rgba(14,16,19,0)" />
            </linearGradient>
            <clipPath id="ridgeHighlightClip">
              <motion.rect
                x="0"
                y="0"
                height="100"
                initial={false}
                animate={{
                  width: activeIndex !== null ? activeProgress * 900 + 20 : 0,
                }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              />
            </clipPath>
          </defs>

          {/* Soft mountain area wash */}
          <path
            d={`${ridgePath} L 880 96 L 20 96 Z`}
            fill="url(#ridgeFill)"
          />

          {/* Baseline dashed horizon */}
          <line
            x1="20"
            y1="86"
            x2="880"
            y2="86"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="1"
            strokeDasharray="3 5"
          />

          {/* Base muted elevation polyline */}
          <path
            d={ridgePath}
            fill="none"
            stroke="rgba(242,239,233,0.28)"
            strokeWidth="1.25"
            vectorEffect="non-scaling-stroke"
          />

          {/* Highlighted Hinoki Gold SVG stroke */}
          <path
            d={ridgePath}
            fill="none"
            stroke="#C8A97E"
            strokeWidth="1.8"
            vectorEffect="non-scaling-stroke"
            clipPath="url(#ridgeHighlightClip)"
          />
        </svg>

        {/* Clickable Destination Nodes positioned accurately over the SVG */}
        {destinations.map((dest, idx) => {
          const isActive = activeIndex === idx;
          const leftPct = (dest.ridgeX / 900) * 100;
          const topPct = (dest.ridgeY / 100) * 100;

          return (
            <button
              key={dest.id}
              type="button"
              onClick={() => onSelect(idx)}
              aria-label={`Inspect ${dest.name} (${dest.index})`}
              aria-pressed={isActive}
              style={{ left: `${leftPct}%`, top: `${topPct}%` }}
              className="group absolute -translate-x-1/2 -translate-y-1/2 p-2 focus:outline-none"
            >
              {/* Outer pulse ring when active */}
              {isActive && (
                <motion.span
                  layoutId="activeRidgeHalo"
                  className="absolute inset-0 m-auto h-7 w-7 rounded-full border border-[#C8A97E]/70 bg-[#C8A97E]/15"
                  transition={{ type: "spring", stiffness: 280, damping: 24 }}
                />
              )}

              {/* Node dot */}
              <span
                className={`relative block rounded-full transition-all duration-300 ${
                  isActive
                    ? "h-3 w-3 bg-[#C8A97E] shadow-[0_0_16px_rgba(200,169,126,0.85)]"
                    : "h-2 w-2 border border-[#F2EFE9]/70 bg-[#0E1013] group-hover:scale-125 group-hover:border-[#C8A97E]"
                }`}
              />

              {/* Index Label 01-04 */}
              <span
                className={`absolute top-full left-1/2 mt-1.5 -translate-x-1/2 rounded-sm bg-[#0E1013]/75 px-1 font-mono text-[10px] tracking-[0.2em] tabular-nums transition-colors ${
                  isActive
                    ? "font-medium text-[#C8A97E]"
                    : "text-[#9A9E9F] group-hover:text-[#F2EFE9]"
                }`}
              >
                {dest.index}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
