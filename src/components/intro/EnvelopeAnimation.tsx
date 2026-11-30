"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { EASE_CINEMATIC } from "@/lib/animations";

interface EnvelopeAnimationProps {
  isOpening: boolean;
  onTriggerOpen: () => void;
  reducedMotion?: boolean;
}

export function EnvelopeAnimation({
  isOpening,
  onTriggerOpen,
  reducedMotion = false,
}: EnvelopeAnimationProps) {
  return (
    <div className="relative flex flex-col items-center justify-center">
      {/* Ambient aura behind envelope */}
      <motion.div
        aria-hidden="true"
        animate={
          isOpening
            ? { scale: 2.6, opacity: 0.95 }
            : reducedMotion
              ? { scale: 1, opacity: 0.45 }
              : { scale: [1, 1.08, 1], opacity: [0.35, 0.55, 0.35] }
        }
        transition={
          isOpening
            ? { duration: 1.4, ease: EASE_CINEMATIC }
            : { duration: 5, repeat: Infinity, ease: "easeInOut" }
        }
        className="pointer-events-none absolute h-56 w-72 rounded-full bg-[radial-gradient(circle,rgba(234,211,177,0.38)_0%,rgba(216,154,167,0.22)_45%,transparent_72%)] blur-2xl"
      />

      {/* Interactive 3D envelope */}
      <motion.button
        type="button"
        onClick={onTriggerOpen}
        disabled={isOpening}
        aria-label="Open your surprise envelope"
        data-cursor="open"
        whileHover={!isOpening && !reducedMotion ? { y: -6, scale: 1.02 } : undefined}
        animate={
          isOpening
            ? { y: 12, scale: 1.05 }
            : reducedMotion
              ? undefined
              : { y: [0, -6, 0] }
        }
        transition={
          isOpening
            ? { duration: 0.8, ease: EASE_CINEMATIC }
            : { duration: 5.5, repeat: Infinity, ease: "easeInOut" }
        }
        className="group relative h-44 w-68 cursor-pointer perspective-[1200px] focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#ead3b1] sm:h-48 sm:w-80"
      >
        {/* Envelope back / base */}
        <div className="relative h-full w-full overflow-hidden rounded-xl border border-[#ead3b1]/30 bg-gradient-to-br from-[#2d1022] via-[#1c0814] to-[#12040c] shadow-[0_24px_70px_rgba(0,0,0,0.65),0_0_40px_rgba(216,154,167,0.14)]">
          {/* Inner glowing letter card rising when opened */}
          <motion.div
            initial={{ y: 24, opacity: 0 }}
            animate={
              isOpening
                ? { y: -54, opacity: 1 }
                : { y: 24, opacity: 0 }
            }
            transition={{ duration: 0.95, delay: 0.28, ease: EASE_CINEMATIC }}
            className="absolute inset-x-4 top-4 bottom-4 rounded-lg border border-[#ead3b1]/50 bg-gradient-to-b from-[#faf4f0] via-[#f5e6dc] to-[#ead3b1] p-4 shadow-[0_0_50px_rgba(234,211,177,0.6)]"
          >
            <div className="flex h-full flex-col items-center justify-center gap-1.5 border border-[#240c1a]/15 p-2 text-center">
              <span className="font-serif text-[11px] tracking-[0.28em] text-[#5c263e] uppercase">
                For You
              </span>
              <span className="font-script text-lg text-[#2e1020]">
                Step inside...
              </span>
            </div>
          </motion.div>

          {/* Left & right inner fold shading */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(152deg, rgba(234,211,177,0.06) 0%, transparent 48%), linear-gradient(208deg, rgba(234,211,177,0.06) 0%, transparent 48%)",
            }}
          />

          {/* Bottom pocket triangle */}
          <svg
            aria-hidden="true"
            viewBox="0 0 320 192"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <polygon
              points="0,192 160,82 320,192"
              fill="url(#envelopeBottomGrad)"
              stroke="rgba(234, 211, 177, 0.24)"
              strokeWidth="1"
            />
            <polygon
              points="0,0 140,98 0,192"
              fill="rgba(34, 11, 25, 0.72)"
            />
            <polygon
              points="320,0 180,98 320,192"
              fill="rgba(28, 9, 20, 0.8)"
            />
            <defs>
              <linearGradient id="envelopeBottomGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2a0f1f" />
                <stop offset="100%" stopColor="#160610" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Top hinged flap */}
        <motion.div
          initial={false}
          animate={{ rotateX: isOpening ? -175 : 0 }}
          transition={{ duration: 0.85, ease: EASE_CINEMATIC }}
          style={{ transformOrigin: "top center", transformStyle: "preserve-3d" }}
          className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[56%]"
        >
          <svg
            viewBox="0 0 320 108"
            preserveAspectRatio="none"
            className="h-full w-full drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)]"
          >
            <polygon
              points="0,0 320,0 160,104"
              fill="url(#envelopeFlapGrad)"
              stroke="rgba(234, 211, 177, 0.34)"
              strokeWidth="1.2"
            />
            <defs>
              <linearGradient id="envelopeFlapGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#3b152b" />
                <stop offset="55%" stopColor="#260c1b" />
                <stop offset="100%" stopColor="#1b0713" />
              </linearGradient>
            </defs>
          </svg>

          {/* Champagne wax seal */}
          <motion.div
            animate={
              isOpening
                ? { scale: 0.7, opacity: 0 }
                : { scale: 1, opacity: 1 }
            }
            transition={{ duration: 0.35 }}
            className="absolute bottom-0 left-1/2 flex h-11 w-11 -translate-x-1/2 translate-y-1/2 items-center justify-center rounded-full border border-[#f7e7ce]/60 bg-gradient-to-br from-[#8c3b55] via-[#5e1f35] to-[#3a1020] shadow-[0_6px_20px_rgba(0,0,0,0.6),0_0_24px_rgba(234,211,177,0.45)] transition-transform duration-500 group-hover:scale-110"
          >
            <Sparkles className="h-4 w-4 text-[#f7e7ce]" strokeWidth={1.6} />
          </motion.div>
        </motion.div>
      </motion.button>
    </div>
  );
}
