"use client";

import React, { Suspense, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Image as DreiImage, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import type { PhotoItem } from "@/config/photos";
import type { MouseState } from "@/hooks/useMousePosition";
import { getAspectDimensions, lerp, seededRandom } from "@/lib/utils";

interface PhotoCard3DProps {
  photo: PhotoItem;
  index: number;
  mouseRef: React.RefObject<MouseState>;
  panOffsetRef?: React.RefObject<{ x: number; y: number }>;
  isHovered?: boolean;
  isDimmed?: boolean;
  interactive?: boolean;
  reducedMotion?: boolean;
  parallaxStrength?: number;
  positionScaleX?: number;
  positionScaleY?: number;
  cullDistance?: number;
  onHoverChange?: (id: string | null) => void;
  onSelect?: (photo: PhotoItem) => void;
}

export function PhotoCard3D({
  photo,
  index,
  mouseRef,
  panOffsetRef,
  isHovered = false,
  isDimmed = false,
  interactive = true,
  reducedMotion = false,
  parallaxStrength = 0.35,
  positionScaleX = 1,
  positionScaleY = 1,
  cullDistance = 14.5,
  onHoverChange,
  onSelect,
}: PhotoCard3DProps) {
  const groupRef = useRef<THREE.Group>(null);
  const borderMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const glowMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const [localHover, setLocalHover] = useState(false);

  const initialInRange = useMemo(() => {
    const px = photo.position.x * positionScaleX;
    const py = photo.position.y * positionScaleY;
    return Math.hypot(px, py * 1.1) < cullDistance;
  }, [photo.position.x, photo.position.y, positionScaleX, positionScaleY, cullDistance]);

  const [mountTexture, setMountTexture] = useState(initialInRange);
  const mountTextureRef = useRef(initialInRange);

  const [baseW, baseH] = useMemo(
    () => getAspectDimensions(photo.aspect),
    [photo.aspect]
  );
  const cardScale = photo.scale ?? 1;
  const width = baseW * cardScale;
  const height = baseH * cardScale;

  const baseX = photo.position.x * positionScaleX;
  const baseY = photo.position.y * positionScaleY;

  // Deterministic gentle floating phase per card
  const floatMeta = useMemo(
    () => ({
      speed: 0.45 + seededRandom(index + 17) * 0.35,
      amplitude: 0.09 + seededRandom(index + 41) * 0.08,
      phase: seededRandom(index + 73) * Math.PI * 2,
      depthFactor: 0.55 + Math.max(0, 3 + photo.position.z) * 0.16,
    }),
    [index, photo.position.z]
  );

  const activeHover = isHovered || localHover;

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;

    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();
    const mouse = mouseRef.current;
    const pan = panOffsetRef?.current;

    // Distance-based texture mounting so 78+ photos stay smooth on mobile GPUs
    if (pan) {
      const dist = Math.hypot(baseX - pan.x, (baseY - pan.y) * 1.15);
      const shouldMount = dist < cullDistance;
      if (shouldMount !== mountTextureRef.current) {
        mountTextureRef.current = shouldMount;
        setMountTexture(shouldMount);
      }
    }

    const floatY = reducedMotion
      ? 0
      : Math.sin(t * floatMeta.speed + floatMeta.phase) * floatMeta.amplitude;
    const floatX = reducedMotion
      ? 0
      : Math.cos(t * floatMeta.speed * 0.7 + floatMeta.phase) *
        (floatMeta.amplitude * 0.45);

    const mouseParallaxX =
      mouse && mouse.active && !reducedMotion
        ? mouse.nx * parallaxStrength * floatMeta.depthFactor
        : 0;
    const mouseParallaxY =
      mouse && mouse.active && !reducedMotion
        ? mouse.ny * parallaxStrength * 0.75 * floatMeta.depthFactor
        : 0;

    const targetX = baseX + floatX + mouseParallaxX;
    const targetY = baseY + floatY + mouseParallaxY;
    const targetZ =
      photo.position.z + (activeHover ? 1.15 : isDimmed ? -0.45 : 0);

    group.position.x = lerp(group.position.x, targetX, dt * 4.2);
    group.position.y = lerp(group.position.y, targetY, dt * 4.2);
    group.position.z = lerp(group.position.z, targetZ, dt * 5.2);

    const targetScale = activeHover ? 1.15 : isDimmed ? 0.94 : 1;
    const nextScale = lerp(group.scale.x, targetScale, dt * 6);
    group.scale.setScalar(nextScale);

    // Subtle 3D tilt following cursor/touch or gentle breathing
    const baseRotX = photo.rotation?.x ?? 0;
    const baseRotY = photo.rotation?.y ?? 0;
    const baseRotZ = photo.rotation?.z ?? 0;

    const tiltX =
      mouse && mouse.active && !reducedMotion
        ? -mouse.ny * (activeHover ? 0.14 : 0.06)
        : reducedMotion
          ? 0
          : Math.sin(t * 0.5 + floatMeta.phase) * 0.025;
    const tiltY =
      mouse && mouse.active && !reducedMotion
        ? mouse.nx * (activeHover ? 0.18 : 0.08)
        : reducedMotion
          ? 0
          : Math.cos(t * 0.45 + floatMeta.phase) * 0.035;

    group.rotation.x = lerp(group.rotation.x, baseRotX + tiltX, dt * 5);
    group.rotation.y = lerp(group.rotation.y, baseRotY + tiltY, dt * 5);
    group.rotation.z = lerp(group.rotation.z, activeHover ? 0 : baseRotZ, dt * 5);

    if (borderMatRef.current) {
      borderMatRef.current.emissiveIntensity = lerp(
        borderMatRef.current.emissiveIntensity,
        activeHover ? 0.58 : isDimmed ? 0.06 : 0.2,
        dt * 6
      );
      borderMatRef.current.opacity = lerp(
        borderMatRef.current.opacity,
        isDimmed ? 0.34 : 0.92,
        dt * 6
      );
    }

    if (glowMatRef.current) {
      glowMatRef.current.opacity = lerp(
        glowMatRef.current.opacity,
        activeHover ? 0.34 : isDimmed ? 0.04 : 0.14,
        dt * 6
      );
    }
  });

  const targetOpacity = isDimmed ? 0.35 : 1;

  return (
    <group
      ref={groupRef}
      position={[baseX, baseY, photo.position.z]}
      rotation={[
        photo.rotation?.x ?? 0,
        photo.rotation?.y ?? 0,
        photo.rotation?.z ?? 0,
      ]}
      onPointerOver={(e) => {
        if (!interactive) return;
        e.stopPropagation();
        setLocalHover(true);
        onHoverChange?.(photo.id);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={(e) => {
        if (!interactive) return;
        e.stopPropagation();
        setLocalHover(false);
        onHoverChange?.(null);
        document.body.style.cursor = "";
      }}
      onClick={(e) => {
        if (!interactive) return;
        e.stopPropagation();
        onSelect?.(photo);
      }}
    >
      {/* Soft luminous halo behind card */}
      <mesh position={[0, 0, -0.08]}>
        <planeGeometry args={[width * 1.24, height * 1.24]} />
        <meshBasicMaterial
          ref={glowMatRef}
          color={activeHover ? "#ead3b1" : "#d89aa7"}
          transparent
          opacity={0.14}
          depthWrite={false}
        />
      </mesh>

      {/* Thin champagne-trimmed dark velvet backing frame */}
      <RoundedBox
        args={[width + 0.055, height + 0.055, 0.025]}
        radius={0.07}
        smoothness={4}
        position={[0, 0, -0.02]}
      >
        <meshStandardMaterial
          ref={borderMatRef}
          color="#240c1a"
          emissive="#ead3b1"
          emissiveIntensity={0.2}
          roughness={0.45}
          metalness={0.35}
          transparent
          opacity={0.92}
        />
      </RoundedBox>

      {/* Actual photograph surface loaded lazily by proximity */}
      {mountTexture && (
        <Suspense fallback={null}>
          <DreiImage
            url={encodeURI(photo.src)}
            scale={[width, height]}
            radius={0.06}
            zoom={activeHover ? 1.04 : 1}
            transparent
            opacity={targetOpacity}
            toneMapped={false}
            position={[0, 0, 0.002]}
          />
        </Suspense>
      )}
    </group>
  );
}
