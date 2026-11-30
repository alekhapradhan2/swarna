"use client";

import React, { useMemo } from "react";
import { motion } from "framer-motion";
import { RotateCcw, Sparkles } from "lucide-react";
import { siteConfig } from "@/config/site";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { EASE_CINEMATIC } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface FinalSurpriseProps {
  onRestart: () => void;
}

/**
 * Generates mathematically crisp parametric heart-shaped constellation stars
 * connected by delicate celestial lines (elegant astronomical aesthetic, never cartoonish).
 */
function buildHeartConstellationPoints(count: number) {
  const points: Array<{ x: number; y: number; r: number }> = [];
  for (let i = 0; i < count; i++) {
    const t = (i / count) * Math.PI * 2;
    const rawX = 16 * Math.pow(Math.sin(t), 3);
    const rawY = -(
      13 * Math.cos(t) -
      5 * Math.cos(2 * t) -
      2 * Math.cos(3 * t) -
      Math.cos(4 * t)
    );
    const x = 160 + rawX * 6.5;
    const y = 148 + rawY * 6.5;
    const r = i % 3 === 0 ? 2.6 : 1.7;
    points.push({ x, y, r });
  }
  return points;
}

export function FinalSurprise({ onRestart }: FinalSurpriseProps) {
  const prefersReducedMotion = useReducedMotion();

  const constellationStars = useMemo(() => buildHeartConstellationPoints(24), []);
  const polylinePoints = useMemo(
    () =>
      [...constellationStars, constellationStars[0]]
        .map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`)
        .join(" "),
    [constellationStars]
  );

  return (
    <section
      id="chapter-final"
      aria-label="Chapter 7: The Final Moment"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#0d0309] via-[#1b0815] to-[#080207] px-6 py-24 text-center"
    >
      {/* Deep burgundy galaxy radial aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(216,154,167,0.22)_0%,rgba(94,31,53,0.24)_34%,transparent_70%)]"
      />

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 0.78, y: 0 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.85, ease: EASE_CINEMATIC }}
          className="mb-8 text-[11px] font-medium tracking-[0.34em] text-[#ead3b1] uppercase"
        >
          {siteConfig.final.chapter}
        </motion.p>

        {/* Heart-shaped constellation SVG */}
        <motion.div
          initial={
            prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9 }
          }
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.2, ease: EASE_CINEMATIC }}
          className="relative mb-8 w-64 sm:w-72"
        >
          <svg
            viewBox="0 0 320 290"
            className="h-auto w-full overflow-visible drop-shadow-[0_0_24px_rgba(234,211,177,0.35)]"
            aria-label="A glowing heart-shaped constellation of stars"
          >
            {/* Thin astronomical constellation filaments */}
            <motion.polyline
              points={polylinePoints}
              fill="none"
              stroke="rgba(234, 211, 177, 0.36)"
              strokeWidth="1"
              strokeDasharray="3 4"
              initial={prefersReducedMotion ? undefined : { pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 2.4, ease: EASE_CINEMATIC }}
            />

            {/* Secondary inner geometric cross-lines for celestial richness */}
            <line
              x1={constellationStars[0].x}
              y1={constellationStars[0].y}
              x2={constellationStars[12].x}
              y2={constellationStars[12].y}
              stroke="rgba(243, 198, 207, 0.14)"
              strokeWidth="0.75"
            />
            <line
              x1={constellationStars[6].x}
              y1={constellationStars[6].y}
              x2={constellationStars[18].x}
              y2={constellationStars[18].y}
              stroke="rgba(243, 198, 207, 0.14)"
              strokeWidth="0.75"
            />

            {/* Constellation Star Nodes */}
            {constellationStars.map((star, idx) => (
              <motion.g key={idx}>
                <motion.circle
                  cx={star.x}
                  cy={star.y}
                  r={star.r * 2.6}
                  fill={idx % 2 === 0 ? "rgba(234,211,177,0.22)" : "rgba(243,198,207,0.22)"}
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { opacity: [0.3, 0.9, 0.3], scale: [0.9, 1.25, 0.9] }
                  }
                  transition={{
                    duration: 2.8 + (idx % 5) * 0.45,
                    delay: (idx % 6) * 0.25,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                <circle
                  cx={star.x}
                  cy={star.y}
                  r={star.r}
                  fill={idx % 3 === 0 ? "#f7e7ce" : "#f3c6cf"}
                />
              </motion.g>
            ))}
          </svg>
        </motion.div>

        {/* Final Romantic Lines */}
        <motion.h2
          initial={
            prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, y: 20, filter: "blur(6px)" }
          }
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.05, delay: 0.2, ease: EASE_CINEMATIC }}
          className="font-serif text-3xl leading-snug font-light text-[#faf4f0] sm:text-5xl md:text-6xl"
        >
          {siteConfig.final.primaryLine}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.0, delay: 0.65, ease: EASE_CINEMATIC }}
          className="mt-6 max-w-xl font-serif text-xl font-light italic text-[#f3c6cf] sm:text-2xl"
        >
          {siteConfig.final.secondaryLine}
        </motion.p>

        {/* Experience It Again */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, delay: 1.0, ease: EASE_CINEMATIC }}
          className="mt-12"
        >
          <MagneticButton onClick={onRestart}>
            <RotateCcw className="h-3.5 w-3.5 text-[#ead3b1]" />
            <span>{siteConfig.final.cta}</span>
          </MagneticButton>
        </motion.div>

        <footer className="mt-20 flex items-center gap-2 text-xs tracking-[0.26em] text-[#ead3b1]/55 uppercase">
          <Sparkles className="h-3 w-3 text-[#d89aa7]" />
          <span>{siteConfig.final.footerNote}</span>
        </footer>
      </div>
    </section>
  );
}
