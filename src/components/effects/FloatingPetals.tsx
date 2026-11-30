"use client";

import React, { useMemo } from "react";
import { motion } from "framer-motion";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { seededRandom } from "@/lib/utils";

export function FloatingPetals() {
  const { isMobile } = useDeviceCapabilities();
  const prefersReducedMotion = useReducedMotion();

  const petals = useMemo(() => {
    const count = isMobile ? 7 : 12;
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${5 + seededRandom(i + 31) * 90}%`,
      size: 10 + seededRandom(i + 71) * 9,
      duration: 13 + seededRandom(i + 131) * 10,
      delay: seededRandom(i + 171) * 10,
      driftX: (seededRandom(i + 231) - 0.5) * 120,
      rotateEnd: 180 + seededRandom(i + 291) * 240,
      opacity: 0.25 + seededRandom(i + 331) * 0.35,
    }));
  }, [isMobile]);

  if (prefersReducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
    >
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          style={{
            left: petal.left,
            top: "-6vh",
            width: `${petal.size}px`,
            height: `${petal.size * 1.35}px`,
          }}
          initial={{ y: "-6vh", x: 0, rotate: 0, opacity: 0 }}
          animate={{
            y: "112vh",
            x: [0, petal.driftX * 0.6, petal.driftX],
            rotate: [0, petal.rotateEnd * 0.5, petal.rotateEnd],
            opacity: [0, petal.opacity, petal.opacity, 0],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute"
        >
          {/* Organic curved rose petal SVG */}
          <svg viewBox="0 0 24 32" className="h-full w-full overflow-visible">
            <path
              d="M12 1C18.5 6 22 14.5 19.5 22.5C17.5 28.5 12 31 12 31C12 31 4.5 27.5 3.5 19.5C2.5 12 7.5 5 12 1Z"
              fill="url(#petalGrad)"
            />
            <defs>
              <linearGradient id="petalGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#f3c6cf" stopOpacity="0.85" />
                <stop offset="65%" stopColor="#d89aa7" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#7a2c48" stopOpacity="0.4" />
              </linearGradient>
            </defs>
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
