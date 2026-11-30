"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { clamp } from "@/lib/utils";

interface ClickBurst {
  id: number;
  x: number;
  y: number;
  message: string;
  driftX: number;
  tilt: number;
}

const FLYING_MESSAGES = [
  "How cute you are",
  "How beautiful you are",
  "Your smile is my whole world to me",
  "You are my Laxmi ❤️",
  "Simply radiant, Swarna",
  "So effortlessly pretty",
  "My favourite person",
  "You make my heart smile",
  "Pure magic",
  "Precious beyond words",
  "Forever my favourite",
  "Always glowing",
  "Cute beyond compare",
];

const OFFSETS = [
  { dx: -20, dy: -24, size: 4, color: "#f7e7ce" },
  { dx: 22, dy: -20, size: 3.5, color: "#f3c6cf" },
  { dx: -26, dy: 12, size: 3, color: "#ead3b1" },
  { dx: 18, dy: 22, size: 4, color: "#f3c6cf" },
  { dx: 2, dy: -32, size: 3, color: "#faf4f0" },
];

export function TouchSparkles() {
  const [bursts, setBursts] = useState<ClickBurst[]>([]);
  const prefersReducedMotion = useReducedMotion();
  const msgIndexRef = useRef(0);

  useEffect(() => {
    if (prefersReducedMotion) return;

    let counter = 0;
    const handlePointerDown = (e: PointerEvent) => {
      const id = ++counter;
      const vw = window.innerWidth || 390;
      const vh = window.innerHeight || 844;

      // Clamp coordinates safely inside viewport so flying text never overflows mobile edges
      const safeX = clamp(e.clientX, 92, vw - 92);
      const safeY = clamp(e.clientY, 72, vh - 48);

      const message =
        FLYING_MESSAGES[msgIndexRef.current % FLYING_MESSAGES.length];
      msgIndexRef.current += 1;

      const driftX = (counter % 2 === 0 ? 1 : -1) * (10 + (counter % 3) * 6);
      const tilt = (counter % 2 === 0 ? -1 : 1) * (2 + (counter % 4));

      setBursts((prev) => [
        ...prev.slice(-5),
        { id, x: safeX, y: safeY, message, driftX, tilt },
      ]);

      window.setTimeout(() => {
        setBursts((prev) => prev.filter((b) => b.id !== id));
      }, 1550);
    };

    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    return () => window.removeEventListener("pointerdown", handlePointerDown);
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[75] overflow-hidden"
    >
      <AnimatePresence>
        {bursts.map((burst) => (
          <div
            key={burst.id}
            style={{ left: burst.x, top: burst.y }}
            className="absolute"
          >
            {/* Soft champagne pulse ring */}
            <motion.span
              initial={{ scale: 0.25, opacity: 0.75 }}
              animate={{ scale: 2.3, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="absolute -top-5 -left-5 h-10 w-10 rounded-full border border-[#ead3b1]/60"
            />

            {/* Stardust motes */}
            {OFFSETS.map((dot, idx) => (
              <motion.span
                key={idx}
                initial={{ x: 0, y: 0, scale: 0.5, opacity: 0.95 }}
                animate={{
                  x: dot.dx,
                  y: dot.dy,
                  scale: 0,
                  opacity: 0,
                }}
                transition={{ duration: 0.78, ease: "easeOut" }}
                style={{
                  width: `${dot.size}px`,
                  height: `${dot.size}px`,
                  backgroundColor: dot.color,
                  boxShadow: `0 0 8px ${dot.color}`,
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
              />
            ))}

            {/* Flying romantic compliment whisper */}
            <motion.div
              initial={{
                opacity: 0,
                y: -8,
                x: "-50%",
                scale: 0.78,
                rotate: burst.tilt,
              }}
              animate={{
                opacity: [0, 1, 1, 0],
                y: -88,
                x: `calc(-50% + ${burst.driftX}px)`,
                scale: [0.85, 1.04, 1],
                rotate: burst.tilt * 0.4,
              }}
              exit={{ opacity: 0 }}
              transition={{
                duration: 1.45,
                times: [0, 0.16, 0.72, 1],
                ease: "easeOut",
              }}
              className="absolute left-0 top-0 whitespace-nowrap rounded-full border border-[#ead3b1]/35 bg-[#1b0713]/82 px-3.5 py-1 shadow-[0_10px_28px_rgba(0,0,0,0.55),0_0_18px_rgba(243,198,207,0.28)] backdrop-blur-md"
            >
              <span className="font-script text-lg tracking-wide text-[#f7e7ce] sm:text-xl">
                {burst.message}
              </span>
            </motion.div>
          </div>
        ))}
      </AnimatePresence>
    </div>
  );
}
