"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import * as THREE from "three";
import type { FilmStateRef } from "@/components/film/PhotoPlane3D";
import type { MouseState } from "@/hooks/useMousePosition";
import { clamp, lerp, seededRandom } from "@/lib/utils";

interface Atmosphere3DProps {
  filmStateRef: React.RefObject<FilmStateRef>;
  mouseRef: React.RefObject<MouseState>;
  castCount: number;
  isMobile: boolean;
  reducedMotion: boolean;
}

export function Atmosphere3D({
  filmStateRef,
  mouseRef,
  castCount,
  isMobile,
  reducedMotion,
}: Atmosphere3DProps) {
  const starsRef = useRef<THREE.Points>(null);
  const heartGroupRef = useRef<THREE.Group>(null);
  const heartMatRef = useRef<THREE.LineBasicMaterial | null>(null);

  const starCount = isMobile ? 220 : 420;

  const starPositions = useMemo(() => {
    const arr = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      arr[i * 3] = (seededRandom(i + 11) - 0.5) * 44;
      arr[i * 3 + 1] = (seededRandom(i + 301) - 0.5) * 28;
      arr[i * 3 + 2] = (seededRandom(i + 701) - 0.5) * 42 - 6;
    }
    return arr;
  }, [starCount]);

  // Mount glowing heart constellation LineLoop cleanly via ref
  useEffect(() => {
    const group = heartGroupRef.current;
    if (!group) return;

    const pts: THREE.Vector3[] = [];
    const steps = Math.max(castCount * 2, 56);
    const heartScale = isMobile ? 0.19 : 0.29;
    const offsetY = isMobile ? 1.55 : 1.35;
    for (let i = 0; i < steps; i++) {
      const t = (i / steps) * Math.PI * 2;
      const hx = 16 * Math.pow(Math.sin(t), 3);
      const hy =
        13 * Math.cos(t) -
        5 * Math.cos(2 * t) -
        2 * Math.cos(3 * t) -
        Math.cos(4 * t);
      pts.push(
        new THREE.Vector3(
          hx * heartScale,
          hy * heartScale + offsetY,
          Math.sin(t * 3) * 0.75 - 0.85
        )
      );
    }

    const geometry = new THREE.BufferGeometry().setFromPoints(pts);
    const material = new THREE.LineBasicMaterial({
      color: "#ead3b1",
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });
    const lineLoop = new THREE.LineLoop(geometry, material);

    heartMatRef.current = material;
    group.add(lineLoop);

    return () => {
      group.remove(lineLoop);
      heartMatRef.current = null;
      geometry.dispose();
      material.dispose();
    };
  }, [castCount, isMobile]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();
    const fs = filmStateRef.current;
    const mouse = mouseRef.current;

    if (starsRef.current && !reducedMotion) {
      const targetRx = mouse?.active ? mouse.ny * 0.04 : 0;
      const targetRy = mouse?.active ? mouse.nx * 0.06 : 0;
      starsRef.current.rotation.y = lerp(
        starsRef.current.rotation.y,
        t * 0.015 + targetRy,
        dt * 2
      );
      starsRef.current.rotation.x = lerp(
        starsRef.current.rotation.x,
        targetRx,
        dt * 2
      );
    }

    const mat = heartMatRef.current;
    const heartGroup = heartGroupRef.current;
    if (mat && heartGroup) {
      const showHeart = clamp((fs.progress - 6.25) / 0.65, 0, 1);
      mat.opacity = lerp(mat.opacity, showHeart * 0.45, dt * 4);
      heartGroup.visible = mat.opacity > 0.01;
      if (!reducedMotion && heartGroup.visible) {
        const pulse = 1 + Math.sin(t * 1.35) * 0.025;
        heartGroup.scale.setScalar(pulse);
      }
    }
  });

  return (
    <group>
      {/* Distant galactic starfield */}
      <points ref={starsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[starPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={isMobile ? 0.085 : 0.065}
          color="#f7e7ce"
          transparent
          opacity={0.75}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      {/* Soft rose & champagne drifting cosmic dust */}
      <Sparkles
        count={isMobile ? 75 : 150}
        scale={[26, 16, 26]}
        size={isMobile ? 2.2 : 1.9}
        speed={reducedMotion ? 0 : 0.28}
        opacity={0.52}
        color="#f3c6cf"
      />
      <Sparkles
        count={isMobile ? 45 : 95}
        scale={[24, 14, 24]}
        size={1.6}
        speed={reducedMotion ? 0 : 0.22}
        opacity={0.58}
        color="#ead3b1"
      />

      {/* Glowing golden-rose heart constellation ring (Scene 07) */}
      <group ref={heartGroupRef} />
    </group>
  );
}
