"use client";

import React, { useState } from "react";

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  fallbackLabel?: string;
}

export function EditorialImage({
  src,
  alt,
  className = "",
  priority = false,
  fallbackLabel = "NIPPON",
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#16191E] via-[#0E1013] to-[#1D1B18] ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          viewBox="0 0 400 260"
          className="h-full w-full opacity-25"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <path
            d="M0 210 Q95 160 170 130 T320 95 L400 135 L400 260 L0 260 Z"
            fill="rgba(200,169,126,0.14)"
          />
          <path
            d="M40 260 L195 75 L340 260"
            fill="none"
            stroke="rgba(242,239,233,0.28)"
            strokeWidth="1"
          />
        </svg>
        <span className="absolute font-mono text-[11px] tracking-[0.35em] text-[#9A9E9F]">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
