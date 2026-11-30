"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { filmTextureCache } from "@/lib/textureCache";
import { computeCardPose } from "@/lib/choreography";
import type { MouseState } from "@/hooks/useMousePosition";
import { lerp } from "@/lib/utils";

const VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D uMap;
  uniform float uHasMap;
  uniform float uOpacity;
  uniform float uSoftness;
  uniform float uGlow;
  uniform float uHover;
  uniform float uRadius;
  uniform float uAspect;
  varying vec2 vUv;

  float roundedBoxSDF(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + r;
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  }

  void main() {
    vec2 centered = (vUv - 0.5) * vec2(uAspect, 1.0);
    vec2 halfSize = vec2(uAspect * 0.5, 0.5);
    float dist = roundedBoxSDF(centered, halfSize, uRadius);

    // Smooth anti-aliased rounded corners
    float alphaMask = 1.0 - smoothstep(-0.008, 0.008, dist);
    if (alphaMask < 0.01) discard;

    vec4 texColor = vec4(0.16, 0.06, 0.12, 1.0);
    if (uHasMap > 0.5) {
      if (uSoftness > 0.02) {
        float offset = uSoftness * 0.014;
        vec4 c0 = texture2D(uMap, vUv);
        vec4 c1 = texture2D(uMap, clamp(vUv + vec2(offset, 0.0), 0.01, 0.99));
        vec4 c2 = texture2D(uMap, clamp(vUv - vec2(offset, 0.0), 0.01, 0.99));
        vec4 c3 = texture2D(uMap, clamp(vUv + vec2(0.0, offset), 0.01, 0.99));
        vec4 c4 = texture2D(uMap, clamp(vUv - vec2(0.0, offset), 0.01, 0.99));
        texColor = (c0 * 2.0 + c1 + c2 + c3 + c4) / 6.0;
      } else {
        texColor = texture2D(uMap, vUv);
      }
    }

    // Subtle champagne-rose inner rim
    float border = smoothstep(-0.026, -0.004, dist) * alphaMask;
    vec3 rimColor = mix(vec3(0.85, 0.60, 0.65), vec3(0.96, 0.88, 0.75), uHover);
    vec3 finalRgb = mix(texColor.rgb, rimColor, border * (0.28 + uGlow * 0.38 + uHover * 0.3));

    // Slight warm brighten on hover
    finalRgb *= (1.0 + uHover * 0.12);

    gl_FragColor = vec4(finalRgb, alphaMask * uOpacity);
  }
`;

export interface FilmStateRef {
  progress: number; // 0..6
  introArrive: number; // 0..1
  explosionBurst: number; // 0..1
}

interface PhotoPlane3DProps {
  index: number;
  total: number;
  src: string;
  filmStateRef: React.RefObject<FilmStateRef>;
  mouseRef: React.RefObject<MouseState>;
  spotlightIndex: number;
  hoveredIndex: number | null;
  isMobile: boolean;
  reducedMotion: boolean;
  onHoverChange: (index: number | null) => void;
  onSelect: (index: number) => void;
}

export function PhotoPlane3D({
  index,
  total,
  src,
  filmStateRef,
  mouseRef,
  spotlightIndex,
  hoveredIndex,
  isMobile,
  reducedMotion,
  onHoverChange,
  onSelect,
}: PhotoPlane3DProps) {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const haloMatRef = useRef<THREE.MeshBasicMaterial>(null);

  const [aspectRatio, setAspectRatio] = useState(0.75);
  const [loadedTexture, setLoadedTexture] = useState<THREE.Texture | null>(null);
  const hoverAmountRef = useRef(0);

  useEffect(() => {
    let cancelled = false;
    const maxDim = isMobile ? 512 : 768;

    const loadTex = () => {
      if (cancelled) return;
      filmTextureCache
        .load(src, maxDim)
        .then((entry) => {
          if (cancelled) return;
          setAspectRatio(entry.aspectRatio);
          setLoadedTexture(entry.texture);
        })
        .catch(() => {
          // Ignore single broken file without crashing the 3D film
        });
    };

    // Lead photo loads immediately; stagger remaining 77 photos smoothly so UI stays 60fps
    if (index === 0) {
      loadTex();
      return () => {
        cancelled = true;
      };
    }

    const timer = window.setTimeout(loadTex, Math.min(index * 18, 1600));
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [src, isMobile, index]);

  const shaderUniforms = useMemo(
    () => ({
      uMap: { value: null as THREE.Texture | null },
      uHasMap: { value: 0 },
      uOpacity: { value: 0 },
      uSoftness: { value: 0.5 },
      uGlow: { value: 0.3 },
      uHover: { value: 0 },
      uRadius: { value: 0.055 },
      uAspect: { value: 0.75 },
    }),
    []
  );

  useEffect(() => {
    const mat = matRef.current;
    if (!mat) return;
    mat.uniforms.uMap.value = loadedTexture;
    mat.uniforms.uHasMap.value = loadedTexture ? 1 : 0;
    mat.uniforms.uAspect.value = aspectRatio;
  }, [loadedTexture, aspectRatio]);

  // Preserve exact original photo aspect ratio on a normalized height = 2.0
  const planeHeight = 2.0;
  const planeWidth = planeHeight * aspectRatio;

  useFrame((state, delta) => {
    const group = groupRef.current;
    const mat = matRef.current;
    if (!group || !mat) return;

    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();
    const fs = filmStateRef.current;
    const mouse = mouseRef.current;

    const pose = computeCardPose(
      index,
      total,
      fs.progress,
      fs.introArrive,
      fs.explosionBurst,
      spotlightIndex,
      reducedMotion ? 0 : t,
      isMobile
    );

    const isHovered = hoveredIndex === index;
    const isDimmedByHover =
      hoveredIndex !== null && hoveredIndex !== index && fs.progress >= 2.5 && fs.progress <= 3.6;

    hoverAmountRef.current = lerp(
      hoverAmountRef.current,
      isHovered ? 1 : 0,
      dt * 7
    );

    const mouseOffsetX =
      mouse && mouse.active && !reducedMotion ? mouse.nx * 0.16 : 0;
    const mouseOffsetY =
      mouse && mouse.active && !reducedMotion ? mouse.ny * 0.12 : 0;

    group.position.x = lerp(group.position.x, pose.x + mouseOffsetX, dt * 6);
    group.position.y = lerp(group.position.y, pose.y + mouseOffsetY, dt * 6);
    group.position.z = lerp(
      group.position.z,
      pose.z + hoverAmountRef.current * 0.85,
      dt * 6
    );

    const hoverTiltX =
      isHovered && mouse?.active ? -mouse.ny * 0.12 : 0;
    const hoverTiltY =
      isHovered && mouse?.active ? mouse.nx * 0.15 : 0;

    group.rotation.x = lerp(group.rotation.x, pose.rx + hoverTiltX, dt * 6);
    group.rotation.y = lerp(group.rotation.y, pose.ry + hoverTiltY, dt * 6);
    group.rotation.z = lerp(group.rotation.z, pose.rz, dt * 6);

    const targetScale =
      pose.scale * (1 + hoverAmountRef.current * 0.16) * (isDimmedByHover ? 0.94 : 1);
    group.scale.setScalar(lerp(group.scale.x, targetScale, dt * 6));

    const targetOpacity =
      pose.opacity * (isDimmedByHover ? 0.42 : 1);

    mat.uniforms.uOpacity.value = lerp(
      mat.uniforms.uOpacity.value,
      targetOpacity,
      dt * 7
    );
    mat.uniforms.uSoftness.value = lerp(
      mat.uniforms.uSoftness.value,
      isHovered ? 0 : pose.softness,
      dt * 7
    );
    mat.uniforms.uGlow.value = lerp(
      mat.uniforms.uGlow.value,
      pose.glow,
      dt * 7
    );
    mat.uniforms.uHover.value = hoverAmountRef.current;

    if (haloMatRef.current) {
      haloMatRef.current.opacity =
        targetOpacity * (0.08 + pose.glow * 0.14 + hoverAmountRef.current * 0.22);
    }

    group.visible = mat.uniforms.uOpacity.value > 0.01 || targetOpacity > 0.01;
  });

  return (
    <group ref={groupRef}>
      {/* Soft rose-champagne atmospheric halo */}
      <mesh position={[0, 0, -0.06]} scale={[planeWidth * 1.38, planeHeight * 1.38, 1]}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial
          ref={haloMatRef}
          color="#d89aa7"
          transparent
          opacity={0.12}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Main photograph texture plane */}
      <mesh
        ref={meshRef}
        onPointerOver={(e) => {
          e.stopPropagation();
          onHoverChange(index);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          onHoverChange(null);
          document.body.style.cursor = "";
        }}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(index);
        }}
      >
        <planeGeometry args={[planeWidth, planeHeight, 1, 1]} />
        <shaderMaterial
          ref={matRef}
          vertexShader={VERTEX_SHADER}
          fragmentShader={FRAGMENT_SHADER}
          uniforms={shaderUniforms}
          transparent
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}
