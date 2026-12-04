"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { SeasonId } from "@/data/japanData";

interface SeasonalParticlesProps {
  season: SeasonId;
}

const PARTICLE_COUNT = 120;

const SEASON_CONFIG: Record<
  SeasonId,
  {
    colorA: string;
    colorB: string;
    size: number;
    fallSpeed: number;
    swayAmp: number;
    opacity: number;
  }
> = {
  haru: {
    colorA: "#F2C6CE",
    colorB: "#F7E4E8",
    size: 0.085,
    fallSpeed: 0.32,
    swayAmp: 0.45,
    opacity: 0.72,
  },
  natsu: {
    colorA: "#9AC9A6",
    colorB: "#E4D392",
    size: 0.075,
    fallSpeed: -0.14, // fireflies gently float upward
    swayAmp: 0.55,
    opacity: 0.65,
  },
  aki: {
    colorA: "#C85A3B",
    colorB: "#D98A4E",
    size: 0.095,
    fallSpeed: 0.42,
    swayAmp: 0.5,
    opacity: 0.78,
  },
  fuyu: {
    colorA: "#E6EFF7",
    colorB: "#F2EFE9",
    size: 0.065,
    fallSpeed: 0.28,
    swayAmp: 0.25,
    opacity: 0.68,
  },
};

function ParticleField({ season }: { season: SeasonId }) {
  const pointsRef = useRef<THREE.Points | null>(null);
  const config = SEASON_CONFIG[season];

  const { positions, seeds, colors } = useMemo(() => {
    const pos = new Float32Array(PARTICLE_COUNT * 3);
    const s = new Float32Array(PARTICLE_COUNT * 3);
    const col = new Float32Array(PARTICLE_COUNT * 3);
    const cA = new THREE.Color(config.colorA);
    const cB = new THREE.Color(config.colorB);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 14;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 9;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 4;

      s[i * 3] = Math.random() * Math.PI * 2;
      s[i * 3 + 1] = 0.6 + Math.random() * 0.8;
      s[i * 3 + 2] = Math.random();

      const mixed = cA.clone().lerp(cB, Math.random());
      col[i * 3] = mixed.r;
      col[i * 3 + 1] = mixed.g;
      col[i * 3 + 2] = mixed.b;
    }

    return { positions: pos, seeds: s, colors: col };
  }, [config.colorA, config.colorB]);

  useFrame((state, delta) => {
    const pts = pointsRef.current;
    if (!pts) return;
    const attr = pts.geometry.getAttribute("position") as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;
    const t = state.clock.elapsedTime;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const idx = i * 3;
      const phase = seeds[idx];
      const speedMul = seeds[idx + 1];

      arr[idx + 1] -= config.fallSpeed * speedMul * delta;
      arr[idx] += Math.sin(t * 0.65 + phase) * config.swayAmp * delta;

      if (config.fallSpeed > 0 && arr[idx + 1] < -4.8) {
        arr[idx + 1] = 4.8;
        arr[idx] = (Math.random() - 0.5) * 14;
      } else if (config.fallSpeed < 0 && arr[idx + 1] > 4.8) {
        arr[idx + 1] = -4.8;
        arr[idx] = (Math.random() - 0.5) * 14;
      }
    }

    attr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={config.size}
        vertexColors
        transparent
        opacity={config.opacity}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function SeasonalParticlesCanvas({
  season,
}: SeasonalParticlesProps) {
  return (
    <div className="pointer-events-none absolute inset-0 h-full w-full">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5], fov: 50 }}
        gl={{ alpha: true, antialias: false, powerPreference: "high-performance" }}
      >
        <ParticleField key={season} season={season} />
      </Canvas>
    </div>
  );
}
