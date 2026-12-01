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

interface FootprintTrail {
  id: number;
  x: number;
  y: number;
  tilt: number;
  driftX: number;
}

const FLYING_MESSAGES = [
  "Your eyes capture my soul ❤️",
  "You're my Lakshmi, my blessing",
  "Even the moon envies your glow",
  "My favourite place to get lost",
  "You are my favourite prayer",
  "Your smile is my whole world",
  "Poetry in a quiet world ✨",
  "God's most beautiful blessing 🌸",
  "You are my whole world",
  "Precious beyond words",
  "Forever my favourite",
  "My Lakshmi ❤️",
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
  const [trailPrints, setTrailPrints] = useState<FootprintTrail[]>([]);
  const prefersReducedMotion = useReducedMotion();
  const msgIndexRef = useRef(0);
  const lastTrailRef = useRef({ time: 0, x: -999, y: -999, step: 0 });

  useEffect(() => {
    if (prefersReducedMotion) return;

    let counter = 0;

    const handlePointerDown = (e: PointerEvent) => {
      const id = ++counter;
      const vw = window.innerWidth || 390;
      const vh = window.innerHeight || 844;

      const safeX = clamp(e.clientX, 92, vw - 92);
      const safeY = clamp(e.clientY, 130, vh - 48);

      const message =
        FLYING_MESSAGES[msgIndexRef.current % FLYING_MESSAGES.length];
      msgIndexRef.current += 1;

      const driftX = (counter % 2 === 0 ? 1 : -1) * (10 + (counter % 3) * 6);
      const tilt = (counter % 2 === 0 ? -1 : 1) * (3 + (counter % 5));

      setBursts((prev) => [
        ...prev.slice(-5),
        { id, x: safeX, y: safeY, message, driftX, tilt },
      ]);

      window.setTimeout(() => {
        setBursts((prev) => prev.filter((b) => b.id !== id));
      }, 1550);
    };

    const handleTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (!touch) return;

      const now = performance.now();
      const prev = lastTrailRef.current;
      const dist = Math.hypot(touch.clientX - prev.x, touch.clientY - prev.y);

      // Throttle cleanly so footprints step along mobile scroll/touch smoothly
      if (now - prev.time < 115 || dist < 34) return;

      const vw = window.innerWidth || 390;
      const vh = window.innerHeight || 844;
      const safeX = clamp(touch.clientX, 24, vw - 24);
      const safeY = clamp(touch.clientY, 24, vh - 24);

      const step = prev.step + 1;
      lastTrailRef.current = {
        time: now,
        x: touch.clientX,
        y: touch.clientY,
        step,
      };

      const id = ++counter;
      const tilt = step % 2 === 0 ? -10 : 10;
      const driftX = step % 2 === 0 ? -8 : 8;

      setTrailPrints((current) => [
        ...current.slice(-6),
        { id, x: safeX, y: safeY, tilt, driftX },
      ]);

      window.setTimeout(() => {
        setTrailPrints((current) => current.filter((p) => p.id !== id));
      }, 950);
    };

    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    return () => {
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("touchmove", handleTouchMove);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[75] overflow-hidden"
    >
      {/* Flowing Lakshmi footprints when touching & scrolling on mobile */}
      <AnimatePresence>
        {trailPrints.map((print) => (
          <motion.div
            key={`trail-${print.id}`}
            style={{ left: print.x, top: print.y }}
            initial={{
              opacity: 0,
              scale: 0.45,
              x: "-50%",
              y: "-50%",
              rotate: print.tilt,
            }}
            animate={{
              opacity: [0, 0.9, 0],
              scale: [0.6, 1.05, 0.85],
              x: `calc(-50% + ${print.driftX}px)`,
              y: "calc(-50% - 28px)",
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="absolute h-8 w-8"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/lakshmi-cursor.png"
              alt=""
              draggable={false}
              className="h-full w-full object-contain drop-shadow-[0_0_10px_rgba(234,211,177,0.8)]"
            />
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Click / tap bursts: Lakshmi footprint + stardust + flying compliment */}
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

            {/* Floating Lakshmi Footprints gliding cleanly above the text */}
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.4,
                x: "-50%",
                y: "calc(-50% - 48px)",
                rotate: -burst.tilt,
              }}
              animate={{
                opacity: [0, 1, 0.95, 0],
                scale: [0.5, 1.15, 1.0, 0.85],
                x: `calc(-50% + ${burst.driftX * 0.45}px)`,
                y: "calc(-50% - 138px)",
                rotate: burst.tilt * 0.5,
              }}
              exit={{ opacity: 0 }}
              transition={{
                duration: 1.45,
                times: [0, 0.2, 0.72, 1],
                ease: "easeOut",
              }}
              className="absolute top-0 left-0 h-10 w-10"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/lakshmi-cursor.png"
                alt=""
                draggable={false}
                className="h-full w-full object-contain drop-shadow-[0_0_14px_rgba(234,211,177,0.85)]"
              />
            </motion.div>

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

            {/* Flying romantic compliment whisper cleanly below the footprints */}
            <motion.div
              initial={{
                opacity: 0,
                y: -6,
                x: "-50%",
                scale: 0.78,
                rotate: burst.tilt,
              }}
              animate={{
                opacity: [0, 1, 1, 0],
                y: -58,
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
              className="absolute top-0 left-0 whitespace-nowrap rounded-full border border-[#ead3b1]/35 bg-[#1b0713]/82 px-3.5 py-1 shadow-[0_10px_28px_rgba(0,0,0,0.55),0_0_18px_rgba(243,198,207,0.28)] backdrop-blur-md"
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
