"use client";

import React, { useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { PhotoItem } from "@/config/photos";
import type { MouseState } from "@/hooks/useMousePosition";
import { computeCameraPose } from "@/lib/choreography";
import { filmTextureCache } from "@/lib/textureCache";
import { lerp } from "@/lib/utils";
import {
  PhotoPlane3D,
  type FilmStateRef,
} from "@/components/film/PhotoPlane3D";
import { Atmosphere3D } from "@/components/film/Atmosphere3D";

interface UniverseFilmSceneProps {
  castPhotos: PhotoItem[];
  filmStateRef: React.RefObject<FilmStateRef>;
  mouseRef: React.RefObject<MouseState>;
  spotlightIndex: number;
  isMobile: boolean;
  isLowPower: boolean;
  reducedMotion: boolean;
  onHoverIndexChange?: (index: number | null) => void;
  onSelectPhoto: (index: number) => void;
}

function FilmCameraRig({
  filmStateRef,
  mouseRef,
  isMobile,
  reducedMotion,
}: {
  filmStateRef: React.RefObject<FilmStateRef>;
  mouseRef: React.RefObject<MouseState>;
  isMobile: boolean;
  reducedMotion: boolean;
}) {
  const lookTargetRef = React.useRef(new THREE.Vector3(0, 0, 0));

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = reducedMotion ? 0 : state.clock.getElapsedTime();
    const fs = filmStateRef.current;
    const mouse = mouseRef.current;

    const camPose = computeCameraPose(
      fs.progress,
      fs.introArrive,
      fs.explosionBurst,
      t,
      isMobile
    );

    const mouseX =
      mouse && mouse.active && !reducedMotion
        ? mouse.nx * (isMobile ? 0.55 : 0.72)
        : 0;
    const mouseY =
      mouse && mouse.active && !reducedMotion
        ? mouse.ny * (isMobile ? 0.35 : 0.45)
        : 0;

    state.camera.position.x = lerp(
      state.camera.position.x,
      camPose.x + mouseX,
      dt * 3.8
    );
    state.camera.position.y = lerp(
      state.camera.position.y,
      camPose.y + mouseY,
      dt * 3.8
    );
    state.camera.position.z = lerp(state.camera.position.z, camPose.z, dt * 3.8);

    const lookTarget = lookTargetRef.current;
    lookTarget.x = lerp(lookTarget.x, camPose.lookX, dt * 4);
    lookTarget.y = lerp(lookTarget.y, camPose.lookY, dt * 4);
    lookTarget.z = lerp(lookTarget.z, camPose.lookZ, dt * 4);

    state.camera.lookAt(lookTarget);
    state.camera.rotation.z = lerp(state.camera.rotation.z, camPose.roll, dt * 3);
  });

  return null;
}

export default function UniverseFilmScene({
  castPhotos,
  filmStateRef,
  mouseRef,
  spotlightIndex,
  isMobile,
  isLowPower,
  reducedMotion,
  onHoverIndexChange,
  onSelectPhoto,
}: UniverseFilmSceneProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const handleHoverChange = (idx: number | null) => {
    setHoveredIndex(idx);
    onHoverIndexChange?.(idx);
  };

  useEffect(() => {
    filmTextureCache.setMaxEntries(isMobile ? 30 : 36);
    return () => {
      filmTextureCache.disposeAll();
    };
  }, [isMobile]);

  return (
    <Canvas
      dpr={isLowPower ? [1, 1.25] : [1, 1.75]}
      camera={{
        position: [0, 0, 10.5],
        fov: isMobile ? 54 : 44,
        near: 0.1,
        far: 80,
      }}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
      }}
      className="h-full w-full"
    >
      <color attach="background" args={["#070206"]} />
      <fogExp2 attach="fog" args={["#070206", 0.046]} />

      <ambientLight intensity={1.1} color="#f5e6e8" />
      <pointLight position={[6, 6, 8]} intensity={1.4} color="#ead3b1" />
      <pointLight position={[-6, -4, 4]} intensity={1.1} color="#d89aa7" />

      <FilmCameraRig
        filmStateRef={filmStateRef}
        mouseRef={mouseRef}
        isMobile={isMobile}
        reducedMotion={reducedMotion}
      />

      <Atmosphere3D
        filmStateRef={filmStateRef}
        mouseRef={mouseRef}
        castCount={castPhotos.length}
        isMobile={isMobile}
        reducedMotion={reducedMotion}
      />

      {castPhotos.map((photo, index) => (
        <PhotoPlane3D
          key={`${photo.id}-${photo.src}`}
          index={index}
          total={castPhotos.length}
          src={photo.src}
          filmStateRef={filmStateRef}
          mouseRef={mouseRef}
          spotlightIndex={spotlightIndex}
          hoveredIndex={hoveredIndex}
          isMobile={isMobile}
          reducedMotion={reducedMotion}
          onHoverChange={handleHoverChange}
          onSelect={onSelectPhoto}
        />
      ))}
    </Canvas>
  );
}
