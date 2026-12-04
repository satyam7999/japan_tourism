"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface PreloaderProps {
  onComplete?: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const duration = 1350; // ~1.4s opening veil
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));
      if (ratio < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          onComplete?.();
        }, 120);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="nippon-preloader"
          initial={{ y: 0, opacity: 1 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0E1013] px-6 select-none"
          aria-label="Loading NIPPON experience"
        >
          {/* Subtle grid backdrop */}
          <div
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)",
              backgroundSize: "120px 120px",
            }}
          />

          <div className="relative flex flex-col items-center gap-8">
            {/* Minimalist Mount Fuji SVG stroke draw */}
            <svg
              viewBox="0 0 180 96"
              className="h-20 w-40 overflow-visible"
              fill="none"
              aria-hidden="true"
            >
              {/* Outer Fuji Silhouette */}
              <motion.path
                d="M12 84 C44 82, 64 50, 77 24 L90 22 L103 24 C116 50, 136 82, 168 84"
                stroke="#F2EFE9"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0.2 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
              />
              {/* Snow cap trace */}
              <motion.path
                d="M72 34 L82 40 L90 35 L98 40 L108 34"
                stroke="#C8A97E"
                strokeWidth="1.15"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.9 }}
                transition={{ duration: 0.7, delay: 0.45, ease: "easeOut" }}
              />
              {/* Horizon line */}
              <motion.line
                x1="0"
                y1="84"
                x2="180"
                y2="84"
                stroke="rgba(255,255,255,0.16)"
                strokeWidth="1"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.9, ease: "easeOut" }}
              />
            </svg>

            <div className="flex flex-col items-center gap-3">
              <p className="font-sans text-[11px] font-medium tracking-[0.42em] text-[#F2EFE9]/90 uppercase">
                NIPPON · 日本
              </p>
              <div className="flex items-center gap-4">
                <span className="h-[1px] w-10 bg-white/15" />
                <span className="font-mono text-xs tracking-[0.25em] text-[#C8A97E] tabular-nums">
                  {String(progress).padStart(3, "0")}%
                </span>
                <span className="h-[1px] w-10 bg-white/15" />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
