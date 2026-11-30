"use client";

import React, { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { heroPhotos } from "@/config/photos";
import { PhotoCard3D } from "@/components/gallery/PhotoCard3D";
import type { MouseState } from "@/hooks/useMousePosition";
import { lerp } from "@/lib/utils";

interface HeroScene3DProps {
  mouseRef: React.RefObject<MouseState>;
  isMobile: boolean;
  isLowPower: boolean;
  reducedMotion: boolean;
}

function HeroCameraRig({
  mouseRef,
  isMobile,
  reducedMotion,
}: {
  mouseRef: React.RefObject<MouseState>;
  isMobile: boolean;
  reducedMotion: boolean;
}) {
  const rigRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();
    const mouse = mouseRef.current;

    // Gentle orbital breathing even when untouched (especially lively on mobile)
    const autoDriftX = reducedMotion ? 0 : Math.sin(t * 0.35) * (isMobile ? 0.55 : 0.25);
    const autoDriftY = reducedMotion ? 0 : Math.cos(t * 0.28) * (isMobile ? 0.32 : 0.14);

    const pointerX =
      mouse && mouse.active && !reducedMotion ? mouse.nx * (isMobile ? 0.65 : 0.5) : 0;
    const pointerY =
      mouse && mouse.active && !reducedMotion ? mouse.ny * (isMobile ? 0.45 : 0.3) : 0;

    state.camera.position.x = lerp(
      state.camera.position.x,
      autoDriftX + pointerX,
      dt * 2.2
    );
    state.camera.position.y = lerp(
      state.camera.position.y,
      autoDriftY + pointerY,
      dt * 2.2
    );
    state.camera.lookAt(0, 0, -1.6);

    if (rigRef.current && !reducedMotion) {
      const targetRotY = (mouse?.active ? mouse.nx * 0.05 : 0) + Math.sin(t * 0.25) * 0.03;
      rigRef.current.rotation.y = lerp(rigRef.current.rotation.y, targetRotY, dt * 2);
    }
  });

  const visibleHeroPhotos = isMobile ? heroPhotos.slice(0, 6) : heroPhotos;

  return (
    <group ref={rigRef}>
      <Sparkles
        count={isMobile ? 65 : 95}
        scale={[15, 10, 8]}
        size={isMobile ? 2.1 : 1.7}
        speed={reducedMotion ? 0 : 0.3}
        opacity={0.6}
        color="#f7e7ce"
      />
      <Sparkles
        count={isMobile ? 40 : 52}
        scale={[14, 9, 7]}
        size={2.5}
        speed={reducedMotion ? 0 : 0.22}
        opacity={0.45}
        color="#f3c6cf"
      />

      {visibleHeroPhotos.map((photo, index) => (
        <PhotoCard3D
          key={photo.id}
          photo={photo}
          index={index}
          mouseRef={mouseRef}
          interactive={false}
          reducedMotion={reducedMotion}
          parallaxStrength={isMobile ? 0.35 : 0.45}
          positionScaleX={isMobile ? 0.48 : 1}
          positionScaleY={isMobile ? 1.12 : 1}
          cullDistance={30}
        />
      ))}
    </group>
  );
}

export default function HeroScene3D({
  mouseRef,
  isMobile,
  isLowPower,
  reducedMotion,
}: HeroScene3DProps) {
  return (
    <Canvas
      dpr={isLowPower ? [1, 1.35] : [1, 1.75]}
      camera={{
        position: [0, 0, isMobile ? 9.2 : 7.6],
        fov: isMobile ? 56 : 44,
      }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
      className="h-full w-full"
    >
      <fog attach="fog" args={["#090308", 7.0, 18.0]} />
      <ambientLight intensity={1.2} color="#f5e6e8" />
      <pointLight position={[4, 4, 5]} intensity={1.45} color="#ead3b1" />
      <pointLight position={[-4, -3, 3]} intensity={1.15} color="#d89aa7" />

      <Suspense fallback={null}>
        <HeroCameraRig
          mouseRef={mouseRef}
          isMobile={isMobile}
          reducedMotion={reducedMotion}
        />
      </Suspense>
    </Canvas>
  );
}
