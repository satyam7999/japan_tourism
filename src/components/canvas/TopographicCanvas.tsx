"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface TopographicCanvasProps {
  elevationRatio?: number; // 0 to 1 based on selected destination
  activeIndex?: number;
}

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  uniform float uTime;
  uniform float uElevation;
  uniform vec2 uMouse;
  varying vec2 vUv;

  // Classic 2D simplex-like smooth value noise
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float value = 0.0;
    float amp = 0.5;
    for (int i = 0; i < 4; i++) {
      value += amp * noise(p);
      p = p * 2.04 + vec2(1.7, 9.2);
      amp *= 0.5;
    }
    return value;
  }

  void main() {
    vec2 uv = vUv;
    vec2 p = (uv - 0.5) * vec2(2.4, 1.5);
    p += uMouse * 0.08;

    float drift = uTime * 0.035;
    float ridgeField = fbm(p * (1.35 + uElevation * 0.45) + vec2(drift, -drift * 0.6));
    float peakMask = exp(-length(p - vec2(0.15, -0.05)) * (1.1 - uElevation * 0.25));
    float height = ridgeField * 0.78 + peakMask * (0.38 + uElevation * 0.22);

    // Topographic contour isolines
    float levels = 15.0;
    float scaled = height * levels;
    float frac = abs(fract(scaled - 0.5) - 0.5) / fwidth(scaled);
    float contour = 1.0 - smoothstep(0.0, 1.35, frac);

    // Subtle secondary golden contour every 5th index line
    float majorScaled = (height * levels) / 5.0;
    float majorFrac = abs(fract(majorScaled - 0.5) - 0.5) / fwidth(majorScaled);
    float majorContour = 1.0 - smoothstep(0.0, 1.4, majorFrac);

    // Drifting volumetric mist layer
    float mist = fbm(p * 1.1 + vec2(-uTime * 0.05, uTime * 0.025));
    float mistGlow = smoothstep(0.38, 0.85, mist) * 0.09;

    vec3 baseColor = vec3(0.055, 0.063, 0.075); // #0E1013
    vec3 contourColor = vec3(0.95, 0.94, 0.91);
    vec3 goldColor = vec3(0.784, 0.663, 0.494); // #C8A97E

    vec3 col = baseColor;
    col += contourColor * contour * 0.065;
    col += goldColor * majorContour * 0.085;
    col += vec3(0.85, 0.84, 0.82) * mistGlow;

    // Vignette towards edges
    float dist = length(uv - 0.5);
    col *= smoothstep(0.95, 0.25, dist * 0.85);

    gl_FragColor = vec4(col, 1.0);
  }
`;

function TopographicPlane({
  elevationRatio = 0.5,
}: {
  elevationRatio: number;
}) {
  const matRef = useRef<THREE.ShaderMaterial | null>(null);
  const smoothedMouse = useRef(new THREE.Vector2(0, 0));
  const smoothedElevation = useRef(elevationRatio);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uElevation: { value: elevationRatio },
      uMouse: { value: new THREE.Vector2(0, 0) },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  useFrame((state, delta) => {
    if (!matRef.current) return;
    matRef.current.uniforms.uTime.value += delta;

    smoothedMouse.current.lerp(state.pointer, 0.04);
    matRef.current.uniforms.uMouse.value.copy(smoothedMouse.current);

    smoothedElevation.current = THREE.MathUtils.lerp(
      smoothedElevation.current,
      elevationRatio,
      0.05
    );
    matRef.current.uniforms.uElevation.value = smoothedElevation.current;
  });

  return (
    <mesh scale={[2, 2, 1]}>
      <planeGeometry args={[1, 1, 1, 1]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        depthWrite={false}
      />
    </mesh>
  );
}

export default function TopographicCanvas({
  elevationRatio = 0.5,
}: TopographicCanvasProps) {
  return (
    <div className="pointer-events-none absolute inset-0 h-full w-full">
      <Canvas
        dpr={[1, 1.5]}
        orthographic
        camera={{ position: [0, 0, 1], zoom: 1, left: -1, right: 1, top: 1, bottom: -1 }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
      >
        <TopographicPlane elevationRatio={elevationRatio} />
      </Canvas>
    </div>
  );
}
