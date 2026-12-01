"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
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
  const footprintStarsRef = useRef<THREE.Points>(null);
  const [footprintTexture, setFootprintTexture] = useState<THREE.Texture | null>(
    null
  );
  const spiralGroupRef = useRef<THREE.Group>(null);
  const spiralMatRef = useRef<THREE.PointsMaterial | null>(null);
  const milkyWayGroupRef = useRef<THREE.Group>(null);
  const milkyWayMatRef = useRef<THREE.PointsMaterial | null>(null);
  const heartGroupRef = useRef<THREE.Group>(null);
  const heartMatRef = useRef<THREE.LineBasicMaterial | null>(null);

  const starCount = isMobile ? 220 : 420;
  const footprintStarCount = isMobile ? 16 : 26;

  const starPositions = useMemo(() => {
    const arr = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      arr[i * 3] = (seededRandom(i + 11) - 0.5) * 44;
      arr[i * 3 + 1] = (seededRandom(i + 301) - 0.5) * 28;
      arr[i * 3 + 2] = (seededRandom(i + 701) - 0.5) * 42 - 6;
    }
    return arr;
  }, [starCount]);

  const footprintPositions = useMemo(() => {
    const arr = new Float32Array(footprintStarCount * 3);
    for (let i = 0; i < footprintStarCount; i++) {
      arr[i * 3] = (seededRandom(i + 1201) - 0.5) * 26;
      arr[i * 3 + 1] = (seededRandom(i + 1401) - 0.5) * 16;
      arr[i * 3 + 2] = -10 + seededRandom(i + 1601) * 11;
    }
    return arr;
  }, [footprintStarCount]);

  // Load Lakshmi footprint texture for drifting background stars
  useEffect(() => {
    const loader = new THREE.TextureLoader();
    let active = true;
    let loadedTex: THREE.Texture | null = null;

    loader.load("/images/lakshmi-cursor.png", (tex) => {
      if (!active) {
        tex.dispose();
        return;
      }
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.generateMipmaps = false;
      loadedTex = tex;
      setFootprintTexture(tex);
    });

    return () => {
      active = false;
      loadedTex?.dispose();
    };
  }, []);

  // Mount 3-arm glowing spiral galaxy stardust for Scene 02 ("Your smile is my whole world to me")
  useEffect(() => {
    const group = spiralGroupRef.current;
    if (!group) return;

    const dustCount = isMobile ? 320 : 560;
    const positions = new Float32Array(dustCount * 3);
    const colors = new Float32Array(dustCount * 3);
    const cRose = new THREE.Color("#f3c6cf");
    const cGold = new THREE.Color("#ead3b1");

    for (let i = 0; i < dustCount; i++) {
      const arm = i % 3;
      const u = seededRandom(i + 401);
      const armAngle = arm * ((Math.PI * 2) / 3);
      const angle = armAngle + u * Math.PI * 2.2 + (seededRandom(i + 501) - 0.5) * 0.45;
      const radius = (1.3 + u * 7.6) * (isMobile ? 0.65 : 1.06);

      const flatX = Math.cos(angle) * radius;
      const flatZ = Math.sin(angle) * radius;

      positions[i * 3] = flatX;
      positions[i * 3 + 1] = flatZ * (isMobile ? 0.62 : 0.52) + (isMobile ? 0.45 : 0.25) + (seededRandom(i + 601) - 0.5) * 0.55;
      positions[i * 3 + 2] = -1.9 + flatZ * 0.72 - u * 1.4;

      const mixColor = cRose.clone().lerp(cGold, seededRandom(i + 709));
      colors[i * 3] = mixColor.r;
      colors[i * 3 + 1] = mixColor.g;
      colors[i * 3 + 2] = mixColor.b;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: isMobile ? 0.08 : 0.065,
      vertexColors: true,
      transparent: true,
      opacity: 0,
      sizeAttenuation: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const points = new THREE.Points(geometry, material);
    spiralMatRef.current = material;
    group.add(points);

    return () => {
      group.remove(points);
      spiralMatRef.current = null;
      geometry.dispose();
      material.dispose();
    };
  }, [isMobile]);

  // Mount 4-arm glowing Milky Way nebula dust for Scene 06 ("Your Smile Is My Whole World To Me")
  useEffect(() => {
    const group = milkyWayGroupRef.current;
    if (!group) return;

    const dustCount = isMobile ? 480 : 880;
    const positions = new Float32Array(dustCount * 3);
    const colors = new Float32Array(dustCount * 3);
    const cCore = new THREE.Color("#f7e7ce");
    const cMid = new THREE.Color("#f3c6cf");
    const cOuter = new THREE.Color("#b695c0");

    for (let i = 0; i < dustCount; i++) {
      const arm = i % 4;
      const u = seededRandom(i + 911);
      const scatter = (seededRandom(i + 1013) - 0.5) * (0.28 + u * 0.45);
      const angle = arm * (Math.PI / 2) + u * Math.PI * 2.45 + scatter;
      const radius = (0.7 + Math.pow(u, 0.85) * 9.0) * (isMobile ? 0.62 : 1.04);

      const flatX = Math.cos(angle) * radius;
      const flatZ = Math.sin(angle) * radius;

      positions[i * 3] = flatX;
      positions[i * 3 + 1] =
        flatZ * (isMobile ? 0.56 : 0.46) +
        flatX * 0.12 +
        (isMobile ? 0.6 : 0.4) +
        (seededRandom(i + 1117) - 0.5) * 0.48;
      positions[i * 3 + 2] = -2.4 + flatZ * 0.8 - u * 1.4;

      const mixColor =
        u < 0.35
          ? cCore.clone().lerp(cMid, u / 0.35)
          : cMid.clone().lerp(cOuter, (u - 0.35) / 0.65);
      colors[i * 3] = mixColor.r;
      colors[i * 3 + 1] = mixColor.g;
      colors[i * 3 + 2] = mixColor.b;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: isMobile ? 0.085 : 0.068,
      vertexColors: true,
      transparent: true,
      opacity: 0,
      sizeAttenuation: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const points = new THREE.Points(geometry, material);
    milkyWayMatRef.current = material;
    group.add(points);

    return () => {
      group.remove(points);
      milkyWayMatRef.current = null;
      geometry.dispose();
      material.dispose();
    };
  }, [isMobile]);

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

    if (footprintStarsRef.current && !reducedMotion) {
      const targetRx = mouse?.active ? mouse.ny * 0.05 : 0;
      const targetRy = mouse?.active ? mouse.nx * 0.07 : 0;
      footprintStarsRef.current.rotation.y = lerp(
        footprintStarsRef.current.rotation.y,
        -t * 0.014 + targetRy,
        dt * 1.8
      );
      footprintStarsRef.current.rotation.x = lerp(
        footprintStarsRef.current.rotation.x,
        Math.sin(t * 0.12) * 0.03 + targetRx,
        dt * 1.8
      );
      footprintStarsRef.current.position.y = Math.sin(t * 0.25) * 0.45;
    }

    const spiralMat = spiralMatRef.current;
    const spiralGroup = spiralGroupRef.current;
    if (spiralMat && spiralGroup) {
      // Visible during Chapter 4 ("Poetry written in stars" spiral galaxy: progress 3.4 -> 4.6)
      const fadeIn = clamp((fs.progress - 3.35) / 0.55, 0, 1);
      const fadeOut = 1 - clamp((fs.progress - 4.45) / 0.45, 0, 1);
      const targetOpacity = fadeIn * fadeOut * 0.72;
      spiralMat.opacity = lerp(spiralMat.opacity, targetOpacity, dt * 4);
      spiralGroup.visible = spiralMat.opacity > 0.01;
      if (!reducedMotion && spiralGroup.visible) {
        spiralGroup.rotation.z = Math.sin(t * 0.08) * 0.04;
      }
    }

    const milkyMat = milkyWayMatRef.current;
    const milkyGroup = milkyWayGroupRef.current;
    if (milkyMat && milkyGroup) {
      // Visible during Chapter 2 ("My Lakshmi" lotus mandala glow: progress 1.4 -> 2.7)
      const fadeIn = clamp((fs.progress - 1.35) / 0.55, 0, 1);
      const fadeOut = 1 - clamp((fs.progress - 2.45) / 0.5, 0, 1);
      milkyMat.opacity = lerp(milkyMat.opacity, fadeIn * fadeOut * 0.6, dt * 4);
      milkyGroup.visible = milkyMat.opacity > 0.01;
      if (!reducedMotion && milkyGroup.visible) {
        milkyGroup.rotation.z = Math.sin(t * 0.1) * 0.03;
      }
    }

    const mat = heartMatRef.current;
    const heartGroup = heartGroupRef.current;
    if (mat && heartGroup) {
      const showHeart = clamp((fs.progress - 4.3) / 0.6, 0, 1);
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

      {/* Drifting 3D Lakshmi footprint stars in the deep background */}
      {footprintTexture && (
        <points ref={footprintStarsRef}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[footprintPositions, 3]}
            />
          </bufferGeometry>
          <pointsMaterial
            size={isMobile ? 1.45 : 1.25}
            map={footprintTexture}
            color="#faf4f0"
            transparent
            opacity={0.55}
            alphaTest={0.05}
            sizeAttenuation
            depthWrite={false}
          />
        </points>
      )}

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

      {/* Glowing 3-arm spiral galaxy stardust (Scene 02) */}
      <group ref={spiralGroupRef} />

      {/* Glowing 4-arm Milky Way nebula dust (Scene 06) */}
      <group ref={milkyWayGroupRef} />

      {/* Glowing golden-rose heart constellation ring (Scene 08) */}
      <group ref={heartGroupRef} />
    </group>
  );
}
