"use client";

import React, { useEffect, useRef } from "react";
import type { MouseState } from "@/hooks/useMousePosition";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { lerp } from "@/lib/utils";

interface CursorGlowProps {
  mouseRef: React.RefObject<MouseState>;
}

export function CursorGlow({ mouseRef }: CursorGlowProps) {
  const glowRef = useRef<HTMLDivElement>(null);
  const { isMobile, isTouch } = useDeviceCapabilities();
  const prefersReducedMotion = useReducedMotion();

  const disabled = isMobile || isTouch || prefersReducedMotion;

  useEffect(() => {
    if (disabled) return;

    let animId = 0;
    let gx = window.innerWidth / 2;
    let gy = window.innerHeight / 2;

    const tick = () => {
      const mouse = mouseRef.current;
      if (mouse && mouse.active && glowRef.current) {
        gx = lerp(gx, mouse.x, 0.08);
        gy = lerp(gy, mouse.y, 0.08);
        glowRef.current.style.transform = `translate3d(${gx}px, ${gy}px, 0) translate(-50%, -50%)`;
        glowRef.current.style.opacity = "1";
      } else if (glowRef.current) {
        glowRef.current.style.opacity = "0";
      }

      animId = window.requestAnimationFrame(tick);
    };

    animId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(animId);
  }, [disabled, mouseRef]);

  if (disabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div
        ref={glowRef}
        style={{ opacity: 0 }}
        className="fixed top-0 left-0 h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(216,154,167,0.13)_0%,rgba(234,211,177,0.06)_38%,transparent_72%)] blur-2xl transition-opacity duration-700"
      />
    </div>
  );
}
