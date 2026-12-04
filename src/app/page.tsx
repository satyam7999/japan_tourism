"use client";

import React, { useRef, useState } from "react";
import { Preloader } from "@/components/ui/Preloader";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { SmoothScrollProvider } from "@/components/ui/SmoothScrollProvider";
import { HeroNavbar } from "@/components/hero/HeroNavbar";
import { HeroExperience } from "@/components/hero/HeroExperience";
import { ManifestoSection } from "@/components/sections/ManifestoSection";
import { RegionsSection } from "@/components/sections/RegionsSection";
import { SeasonsSection } from "@/components/sections/SeasonsSection";
import { CraftBentoSection } from "@/components/sections/CraftBentoSection";
import { JourneyCuratorSection } from "@/components/sections/JourneyCuratorSection";
import { EditorialFooter } from "@/components/sections/EditorialFooter";

export default function HomePage() {
  const [activeDestIndex, setActiveDestIndex] = useState<number | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);

  const handleToggleAudio = () => {
    const video = heroVideoRef.current;
    const nextMuted = !isMuted;

    if (video) {
      video.muted = nextMuted;
      if (!nextMuted) {
        video.volume = 1;
        if (video.paused) {
          video.play().catch(() => {});
        }
      }
    }

    setIsMuted(nextMuted);
  };

  return (
    <SmoothScrollProvider>
      <Preloader />
      <CustomCursor />

      <HeroNavbar
        isMuted={isMuted}
        onToggleAudio={handleToggleAudio}
        onReturnToFilm={() => setActiveDestIndex(null)}
      />

      <main className="relative bg-[#0E1013] text-[#F2EFE9]">
        <HeroExperience
          activeDestIndex={activeDestIndex}
          onChangeDestIndex={setActiveDestIndex}
          isMuted={isMuted}
          videoRef={heroVideoRef}
        />

        <ManifestoSection />
        <RegionsSection />
        <SeasonsSection />
        <CraftBentoSection />
        <JourneyCuratorSection />
      </main>

      <EditorialFooter />
    </SmoothScrollProvider>
  );
}
