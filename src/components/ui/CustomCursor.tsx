"use client";

import React, { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [cursorState, setCursorState] = useState<{
    mode: "default" | "interactive" | "label";
    text: string;
    visible: boolean;
  }>({
    mode: "default",
    text: "",
    visible: false,
  });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;

    setEnabled(true);
    document.body.classList.add("custom-cursor-active");

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let rafId = 0;

    const handleMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }

      const target = e.target as HTMLElement | null;
      const labelTarget = target?.closest("[data-cursor-text]") as HTMLElement | null;
      const interactiveTarget = target?.closest(
        'a, button, [role="button"], input, textarea, select, [data-cursor="interactive"]'
      ) as HTMLElement | null;

      if (labelTarget) {
        const txt = labelTarget.getAttribute("data-cursor-text") || "VIEW";
        setCursorState({ mode: "label", text: txt, visible: true });
      } else if (interactiveTarget) {
        setCursorState({ mode: "interactive", text: "", visible: true });
      } else {
        setCursorState((prev) =>
          prev.mode === "default" && prev.visible
            ? prev
            : { mode: "default", text: "", visible: true }
        );
      }
    };

    const handleLeave = () => {
      setCursorState((prev) => ({ ...prev, visible: false }));
    };

    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(animateRing);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    rafId = requestAnimationFrame(animateRing);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  const isLabel = cursorState.mode === "label";
  const isInteractive = cursorState.mode === "interactive";

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-[90] transition-opacity duration-300 ${
        cursorState.visible ? "opacity-100" : "opacity-0"
      }`}
      aria-hidden="true"
    >
      {/* Inner crisp dot */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 rounded-full transition-all duration-200 ${
          isLabel
            ? "h-0 w-0 opacity-0"
            : isInteractive
            ? "h-1.5 w-1.5 bg-[#C8A97E]"
            : "h-1.5 w-1.5 bg-[#F2EFE9]"
        }`}
      />

      {/* Trailing outer ring / label badge */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 flex items-center justify-center rounded-full border transition-[width,height,border-color,background-color] duration-300 ease-out ${
          isLabel
            ? "h-16 w-16 border-[#C8A97E]/70 bg-[#0E1013]/85 backdrop-blur-sm"
            : isInteractive
            ? "h-11 w-11 border-[#C8A97E]/80 bg-[#C8A97E]/10"
            : "h-7 w-7 border-[#F2EFE9]/35 bg-transparent"
        }`}
      >
        {isLabel && (
          <span className="font-mono text-[10px] tracking-[0.22em] text-[#F2EFE9]">
            {cursorState.text}
          </span>
        )}
      </div>
    </div>
  );
}
