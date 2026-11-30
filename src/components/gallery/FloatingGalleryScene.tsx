"use client";

import React, { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import * as THREE from "three";
import type { PhotoCategory, PhotoItem } from "@/config/photos";
import { PhotoCard3D } from "@/components/gallery/PhotoCard3D";
import type { MouseState } from "@/hooks/useMousePosition";
import { clamp, lerp } from "@/lib/utils";

interface FloatingGallerySceneProps {
  items: PhotoItem[];
  mouseRef: React.RefObject<MouseState>;
  hoveredId: string | null;
  activeCategory: PhotoCategory | "all";
  isMobile: boolean;
  isLowPower: boolean;
  reducedMotion: boolean;
  onHoverChange: (id: string | null) => void;
  onSelectPhoto: (photo: PhotoItem) => void;
}

function GalaxyStage({
  items,
  mouseRef,
  panTargetRef,
  panOffsetRef,
  isDraggingRef,
  hoveredId,
  activeCategory,
  isMobile,
  reducedMotion,
  onHoverChange,
  onSelectPhoto,
}: Omit<FloatingGallerySceneProps, "isLowPower"> & {
  panTargetRef: React.RefObject<{ x: number; y: number }>;
  panOffsetRef: React.RefObject<{ x: number; y: number }>;
  isDraggingRef: React.RefObject<boolean>;
}) {
  const galaxyRef = useRef<THREE.Group>(null);
  const scaleX = isMobile ? 0.78 : 1;
  const scaleY = isMobile ? 0.92 : 1;

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();
    const mouse = mouseRef.current;

    // Gentle automatic cosmic drift + user drag pan + subtle cursor gravitation
    const autoDriftX = reducedMotion ? 0 : Math.sin(t * 0.14) * (isMobile ? 1.15 : 0.6);
    const autoDriftY = reducedMotion ? 0 : Math.cos(t * 0.11) * (isMobile ? 0.45 : 0.25);

    const cursorPullX =
      mouse && mouse.active && !reducedMotion && !isMobile ? mouse.nx * 2.1 : 0;
    const cursorPullY =
      mouse && mouse.active && !reducedMotion && !isMobile ? mouse.ny * 1.15 : 0;

    const desiredX = panTargetRef.current.x + autoDriftX + cursorPullX;
    const desiredY = panTargetRef.current.y + autoDriftY + cursorPullY;

    panOffsetRef.current.x = lerp(panOffsetRef.current.x, desiredX, dt * 3.5);
    panOffsetRef.current.y = lerp(panOffsetRef.current.y, desiredY, dt * 3.5);

    state.camera.position.x = panOffsetRef.current.x;
    state.camera.position.y = panOffsetRef.current.y;
    state.camera.lookAt(
      panOffsetRef.current.x * 0.88,
      panOffsetRef.current.y * 0.88,
      -1.8
    );

    if (galaxyRef.current && !reducedMotion) {
      const tiltTargetY =
        (mouse?.active ? mouse.nx * 0.055 : 0) + Math.sin(t * 0.2) * 0.025;
      const tiltTargetX =
        (mouse?.active ? -mouse.ny * 0.035 : 0) + Math.cos(t * 0.18) * 0.015;
      galaxyRef.current.rotation.y = lerp(
        galaxyRef.current.rotation.y,
        tiltTargetY,
        dt * 2
      );
      galaxyRef.current.rotation.x = lerp(
        galaxyRef.current.rotation.x,
        tiltTargetX,
        dt * 2
      );
    }
  });

  const handleSafeSelect = (photo: PhotoItem) => {
    if (isDraggingRef.current) return;
    onSelectPhoto(photo);
  };

  return (
    <group ref={galaxyRef}>
      <Sparkles
        count={isMobile ? 95 : 160}
        scale={[34, 16, 12]}
        size={isMobile ? 2.1 : 1.7}
        speed={reducedMotion ? 0 : 0.25}
        opacity={0.58}
        color="#f7e7ce"
      />
      <Sparkles
        count={isMobile ? 55 : 90}
        scale={[32, 14, 11]}
        size={2.5}
        speed={reducedMotion ? 0 : 0.18}
        opacity={0.44}
        color="#d89aa7"
      />

      {items.map((photo, index) => {
        const matchesCategory =
          activeCategory === "all" || photo.category === activeCategory;
        const isHovered = hoveredId === photo.id;
        const isDimmed =
          (hoveredId !== null && hoveredId !== photo.id) || !matchesCategory;

        return (
          <PhotoCard3D
            key={photo.id}
            photo={photo}
            index={index + 10}
            mouseRef={mouseRef}
            panOffsetRef={panOffsetRef}
            isHovered={isHovered}
            isDimmed={isDimmed}
            interactive
            reducedMotion={reducedMotion}
            parallaxStrength={isMobile ? 0.35 : 0.5}
            positionScaleX={scaleX}
            positionScaleY={scaleY}
            cullDistance={isMobile ? 10.5 : 14.5}
            onHoverChange={onHoverChange}
            onSelect={handleSafeSelect}
          />
        );
      })}
    </group>
  );
}

export default function FloatingGalleryScene({
  items,
  mouseRef,
  hoveredId,
  activeCategory,
  isMobile,
  isLowPower,
  reducedMotion,
  onHoverChange,
  onSelectPhoto,
}: FloatingGallerySceneProps) {
  const panTargetRef = useRef({ x: 0, y: 0 });
  const panOffsetRef = useRef({ x: 0, y: 0 });
  const isDraggingRef = useRef(false);
  const pointerOriginRef = useRef<{
    x: number;
    y: number;
    panX: number;
    panY: number;
    active: boolean;
  }>({ x: 0, y: 0, panX: 0, panY: 0, active: false });

  const maxPanX = isMobile ? 11.2 : 12.6;
  const maxPanY = isMobile ? 4.4 : 4.2;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = false;
    pointerOriginRef.current = {
      x: e.clientX,
      y: e.clientY,
      panX: panTargetRef.current.x,
      panY: panTargetRef.current.y,
      active: true,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointerOriginRef.current.active) return;
    const dx = e.clientX - pointerOriginRef.current.x;
    const dy = e.clientY - pointerOriginRef.current.y;
    if (Math.hypot(dx, dy) > 8) {
      isDraggingRef.current = true;
    }
    const sensitivity = isMobile ? 0.022 : 0.015;
    panTargetRef.current.x = clamp(
      pointerOriginRef.current.panX - dx * sensitivity,
      -maxPanX,
      maxPanX
    );
    panTargetRef.current.y = clamp(
      pointerOriginRef.current.panY + dy * sensitivity,
      -maxPanY,
      maxPanY
    );
  };

  const handlePointerUp = () => {
    pointerOriginRef.current.active = false;
    window.setTimeout(() => {
      isDraggingRef.current = false;
    }, 60);
  };

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onPointerLeave={handlePointerUp}
      className="h-full w-full touch-none select-none cursor-grab active:cursor-grabbing"
    >
      <Canvas
        dpr={isLowPower ? [1, 1.3] : [1, 1.75]}
        camera={{
          position: [0, 0, isMobile ? 10.2 : 9.0],
          fov: isMobile ? 56 : 46,
        }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        className="h-full w-full"
      >
        <fog attach="fog" args={["#090308", 8.5, 20.5]} />
        <ambientLight intensity={1.25} color="#f5e6e8" />
        <pointLight position={[5, 4, 6]} intensity={1.5} color="#ead3b1" />
        <pointLight position={[-5, -4, 4]} intensity={1.2} color="#d89aa7" />

        <Suspense fallback={null}>
          <GalaxyStage
            items={items}
            mouseRef={mouseRef}
            panTargetRef={panTargetRef}
            panOffsetRef={panOffsetRef}
            isDraggingRef={isDraggingRef}
            hoveredId={hoveredId}
            activeCategory={activeCategory}
            isMobile={isMobile}
            reducedMotion={reducedMotion}
            onHoverChange={onHoverChange}
            onSelectPhoto={onSelectPhoto}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
