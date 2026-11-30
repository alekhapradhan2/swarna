"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { siteConfig } from "@/config/site";
import { EnvelopeAnimation } from "@/components/intro/EnvelopeAnimation";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { EASE_CINEMATIC } from "@/lib/animations";
import { seededRandom } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface IntroScreenProps {
  visible: boolean;
  onComplete: () => void;
  onUnlockAudio: () => void;
}

export function IntroScreen({
  visible,
  onComplete,
  onUnlockAudio,
}: IntroScreenProps) {
  const [isOpening, setIsOpening] = useState(false);
  const [showLightBloom, setShowLightBloom] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const stars = useMemo(
    () =>
      Array.from({ length: 42 }, (_, idx) => ({
        id: idx,
        left: `${seededRandom(idx + 1) * 100}%`,
        top: `${seededRandom(idx + 101) * 100}%`,
        size: 1.2 + seededRandom(idx + 201) * 2.4,
        delay: seededRandom(idx + 301) * 4,
        duration: 3.5 + seededRandom(idx + 401) * 4,
        isRose: idx % 4 === 0,
      })),
    []
  );

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    onUnlockAudio();

    const bloomDelay = prefersReducedMotion ? 150 : 750;
    const finishDelay = prefersReducedMotion ? 450 : 1650;

    window.setTimeout(() => {
      setShowLightBloom(true);
    }, bloomDelay);

    window.setTimeout(() => {
      onComplete();
      // Reset local flags smoothly after exit
      window.setTimeout(() => {
        setIsOpening(false);
        setShowLightBloom(false);
      }, 600);
    }, finishDelay);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.section
          key="intro-secret"
          aria-label="Chapter 1: The Secret"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: prefersReducedMotion ? 1 : 1.03,
            transition: { duration: 1.0, ease: EASE_CINEMATIC },
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#090308] px-6 py-12 text-center"
        >
          {/* Dreamy galaxy gradient layers */}
          <div
            aria-hidden="true"
            className="animate-nebula pointer-events-none absolute -top-1/4 -left-1/4 h-[140%] w-[140%] opacity-60"
            style={{
              background:
                "radial-gradient(circle at 30% 35%, rgba(88, 28, 59, 0.42), transparent 45%), radial-gradient(circle at 72% 60%, rgba(182, 149, 192, 0.16), transparent 45%), radial-gradient(circle at 50% 80%, rgba(216, 154, 167, 0.14), transparent 50%)",
            }}
          />

          {/* Subtle ambient stars */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            {stars.map((star) => (
              <motion.span
                key={star.id}
                style={{
                  left: star.left,
                  top: star.top,
                  width: `${star.size}px`,
                  height: `${star.size}px`,
                  backgroundColor: star.isRose ? "#f3c6cf" : "#f7e7ce",
                  boxShadow: star.isRose
                    ? "0 0 8px rgba(243, 198, 207, 0.7)"
                    : "0 0 8px rgba(247, 231, 206, 0.75)",
                }}
                animate={
                  prefersReducedMotion
                    ? { opacity: 0.55 }
                    : {
                        opacity: [0.2, 0.85, 0.2],
                        y: [0, -8, 0],
                      }
                }
                transition={
                  prefersReducedMotion
                    ? undefined
                    : {
                        duration: star.duration,
                        delay: star.delay,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }
                }
                className="absolute rounded-full"
              />
            ))}
          </div>

          {/* Center narrative */}
          <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 0.78, y: 0 }}
              transition={{ duration: 0.9, delay: 0.15, ease: EASE_CINEMATIC }}
              className="mb-4 text-[11px] font-medium tracking-[0.38em] text-[#ead3b1] uppercase"
            >
              {siteConfig.intro.eyebrow}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.0, delay: 0.3, ease: EASE_CINEMATIC }}
              className="font-serif text-4xl font-light tracking-[0.14em] text-[#faf4f0] sm:text-5xl md:text-6xl"
            >
              {siteConfig.intro.title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.0, delay: 0.5, ease: EASE_CINEMATIC }}
              className="mt-5 max-w-lg font-serif text-lg leading-relaxed font-light italic text-[#faf4f0]/80 sm:text-xl"
            >
              {siteConfig.intro.subtitle}
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.72 }}
              transition={{ duration: 1.0, delay: 0.7, ease: EASE_CINEMATIC }}
              className="mt-3 font-script text-xl text-[#f3c6cf] sm:text-2xl"
            >
              {siteConfig.intro.whisper}
            </motion.p>

            {/* Glowing envelope centerpiece */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.05, delay: 0.85, ease: EASE_CINEMATIC }}
              className="mt-10 mb-10"
            >
              <EnvelopeAnimation
                isOpening={isOpening}
                onTriggerOpen={handleOpen}
                reducedMotion={prefersReducedMotion}
              />
            </motion.div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: isOpening ? 0 : 1, y: isOpening ? 8 : 0 }}
              transition={{ duration: 0.8, delay: isOpening ? 0 : 1.05, ease: EASE_CINEMATIC }}
            >
              <MagneticButton onClick={handleOpen} disabled={isOpening}>
                <Sparkles className="h-3.5 w-3.5 text-[#ead3b1]" />
                <span>{siteConfig.intro.cta}</span>
              </MagneticButton>
            </motion.div>
          </div>

          {/* Radiant light bloom transition on envelope open */}
          <AnimatePresence>
            {showLightBloom && (
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.3 }}
                animate={{ opacity: 1, scale: 3.2 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.95, ease: EASE_CINEMATIC }}
                className="pointer-events-none fixed inset-0 z-30 flex items-center justify-center"
              >
                <div className="h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(250,244,240,0.92)_0%,rgba(234,211,177,0.65)_32%,rgba(216,154,167,0.28)_62%,transparent_75%)] blur-xl" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
