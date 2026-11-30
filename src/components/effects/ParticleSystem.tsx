"use client";

import React, { useEffect, useRef } from "react";
import type { MouseState } from "@/hooks/useMousePosition";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { seededRandom } from "@/lib/utils";

interface ParticleSystemProps {
  mouseRef: React.RefObject<MouseState>;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  baseAlpha: number;
  phase: number;
  kind: "star" | "dust" | "rose";
}

export function ParticleSystem({ mouseRef }: ParticleSystemProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { isMobile, isLowPower } = useDeviceCapabilities();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize, { passive: true });

    const count = prefersReducedMotion ? 28 : isMobile || isLowPower ? 42 : 76;
    const particles: Particle[] = Array.from({ length: count }, (_, i) => {
      const r1 = seededRandom(i + 11);
      const r2 = seededRandom(i + 111);
      const r3 = seededRandom(i + 211);
      const kind: Particle["kind"] =
        i % 5 === 0 ? "rose" : i % 3 === 0 ? "dust" : "star";

      return {
        x: r1 * width,
        y: r2 * height,
        vx: (r3 - 0.5) * 0.18,
        vy: -0.08 - seededRandom(i + 311) * 0.18,
        size:
          kind === "rose"
            ? 2.2 + seededRandom(i + 411) * 1.8
            : kind === "dust"
              ? 1.4 + seededRandom(i + 511) * 1.4
              : 0.8 + seededRandom(i + 611) * 1.2,
        alpha: 0.35,
        baseAlpha: 0.22 + seededRandom(i + 711) * 0.45,
        phase: seededRandom(i + 811) * Math.PI * 2,
        kind,
      };
    });

    const renderFrame = (timeMs: number) => {
      ctx.clearRect(0, 0, width, height);
      const t = timeMs * 0.001;
      const mouse = mouseRef.current;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!prefersReducedMotion) {
          // Gentle organic drift
          p.x += p.vx + Math.sin(t * 0.5 + p.phase) * 0.12;
          p.y += p.vy;

          // Subtle mouse attraction when pointer is near
          if (mouse && mouse.active && !isMobile) {
            const dx = mouse.x - p.x;
            const dy = mouse.y - p.y;
            const distSq = dx * dx + dy * dy;
            if (distSq > 900 && distSq < 48400) {
              const dist = Math.sqrt(distSq);
              p.x += (dx / dist) * 0.25;
              p.y += (dy / dist) * 0.25;
            }
          }

          if (p.y < -12) p.y = height + 12;
          if (p.x < -12) p.x = width + 12;
          if (p.x > width + 12) p.x = -12;

          p.alpha = p.baseAlpha * (0.65 + 0.35 * Math.sin(t * 1.3 + p.phase));
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);

        if (p.kind === "rose") {
          ctx.fillStyle = `rgba(243, 198, 207, ${p.alpha.toFixed(3)})`;
          ctx.shadowBlur = 10;
          ctx.shadowColor = "rgba(216, 154, 167, 0.55)";
        } else if (p.kind === "dust") {
          ctx.fillStyle = `rgba(234, 211, 177, ${p.alpha.toFixed(3)})`;
          ctx.shadowBlur = 7;
          ctx.shadowColor = "rgba(234, 211, 177, 0.45)";
        } else {
          ctx.fillStyle = `rgba(250, 244, 240, ${p.alpha.toFixed(3)})`;
          ctx.shadowBlur = 4;
          ctx.shadowColor = "rgba(250, 244, 240, 0.35)";
        }

        ctx.fill();
      }

      ctx.shadowBlur = 0;
      if (!prefersReducedMotion) {
        animId = window.requestAnimationFrame(renderFrame);
      }
    };

    animId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
    };
  }, [isLowPower, isMobile, mouseRef, prefersReducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 h-full w-full"
    />
  );
}
