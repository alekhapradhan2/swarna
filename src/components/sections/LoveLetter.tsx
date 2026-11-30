"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Feather, Sparkles } from "lucide-react";
import { siteConfig } from "@/config/site";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { EASE_CINEMATIC } from "@/lib/animations";
import { seededRandom } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function LoveLetter() {
  const [isOpen, setIsOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const glowingMotes = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        left: `${10 + seededRandom(i + 501) * 80}%`,
        top: `${8 + seededRandom(i + 601) * 84}%`,
        size: 2 + seededRandom(i + 701) * 3,
        duration: 4 + seededRandom(i + 801) * 4,
        delay: seededRandom(i + 901) * 2.5,
      })),
    []
  );

  return (
    <section
      id="chapter-letter"
      aria-label="Chapter 6: A Letter For You"
      className="relative flex min-h-[85vh] flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#0c0309] via-[#1a0814] to-[#0d0309] px-6 py-24 sm:py-32"
    >
      {/* Ambient particles around the letter */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {glowingMotes.map((mote) => (
          <motion.span
            key={mote.id}
            style={{
              left: mote.left,
              top: mote.top,
              width: `${mote.size}px`,
              height: `${mote.size}px`,
            }}
            animate={
              prefersReducedMotion
                ? { opacity: 0.35 }
                : {
                    opacity: [0.15, 0.7, 0.15],
                    y: [0, -14, 0],
                    x: [0, 6, 0],
                  }
            }
            transition={
              prefersReducedMotion
                ? undefined
                : {
                    duration: mote.duration,
                    delay: mote.delay,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }
            }
            className="absolute rounded-full bg-[#ead3b1] shadow-[0_0_10px_rgba(234,211,177,0.75)]"
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto w-full max-w-2xl text-center">
        <p className="mb-4 text-[11px] font-medium tracking-[0.34em] text-[#ead3b1] uppercase">
          {siteConfig.letter.chapter}
        </p>

        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.div
              key="sealed-letter"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{
                opacity: 0,
                scale: 0.94,
                y: -16,
                transition: { duration: 0.55, ease: EASE_CINEMATIC },
              }}
              transition={{ duration: 0.9, ease: EASE_CINEMATIC }}
              className="mt-6 flex flex-col items-center"
            >
              <h2 className="mb-10 font-serif text-3xl font-light italic text-[#faf4f0] sm:text-5xl">
                {siteConfig.letter.sealedPrompt}
              </h2>

              {/* Sealed Envelope Card */}
              <button
                type="button"
                onClick={() => setIsOpen(true)}
                aria-label="Open sealed letter"
                className="group relative mb-10 flex h-52 w-80 cursor-pointer items-center justify-center overflow-hidden rounded-2xl border border-[#ead3b1]/30 bg-gradient-to-br from-[#2d1022] via-[#1c0814] to-[#12040c] shadow-[0_24px_75px_rgba(0,0,0,0.65),0_0_45px_rgba(216,154,167,0.16)] transition-transform duration-500 hover:-translate-y-1.5 focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-[#ead3b1] sm:h-56 sm:w-96"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 384 224"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                >
                  <polygon
                    points="0,0 384,0 192,126"
                    fill="rgba(56, 20, 42, 0.72)"
                    stroke="rgba(234, 211, 177, 0.28)"
                    strokeWidth="1"
                  />
                  <polygon
                    points="0,224 192,112 384,224"
                    fill="rgba(28, 9, 20, 0.85)"
                    stroke="rgba(234, 211, 177, 0.18)"
                    strokeWidth="1"
                  />
                </svg>

                {/* Wax Seal */}
                <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-[#f7e7ce]/65 bg-gradient-to-br from-[#953e59] via-[#622037] to-[#3c1020] shadow-[0_8px_25px_rgba(0,0,0,0.6),0_0_24px_rgba(234,211,177,0.45)] transition-transform duration-500 group-hover:scale-110">
                  <Feather className="h-5 w-5 text-[#f7e7ce]" strokeWidth={1.6} />
                </div>
              </button>

              <MagneticButton onClick={() => setIsOpen(true)}>
                <Sparkles className="h-3.5 w-3.5 text-[#ead3b1]" />
                <span>{siteConfig.letter.openCta}</span>
              </MagneticButton>
            </motion.div>
          ) : (
            <motion.div
              key="opened-letter"
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scaleY: 0.82, y: 24, rotateX: 16 }
              }
              animate={{ opacity: 1, scaleY: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.95, ease: EASE_CINEMATIC }}
              style={{ transformOrigin: "top center" }}
              className="relative mx-auto mt-6 overflow-hidden rounded-2xl border border-[#ead3b1]/35 bg-gradient-to-b from-[#28101e]/95 via-[#1c0a15]/96 to-[#13050e]/98 p-8 text-left shadow-[0_30px_90px_rgba(0,0,0,0.75),0_0_60px_rgba(216,154,167,0.18)] backdrop-blur-xl sm:p-12 md:p-14"
            >
              {/* Delicate corner hairline ornament */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 rounded-xl border border-[#ead3b1]/15"
              />

              <div className="relative z-10">
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.25 }}
                  className="font-script text-2xl text-[#f3c6cf] sm:text-3xl"
                >
                  {siteConfig.letter.salutation}
                </motion.p>

                <div className="mt-7 space-y-5">
                  {siteConfig.letter.paragraphs.map((line, idx) => (
                    <motion.p
                      key={idx}
                      initial={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, y: 12, filter: "blur(4px)" }
                      }
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      transition={{
                        duration: 0.85,
                        delay: prefersReducedMotion ? 0.1 : 0.45 + idx * 0.24,
                        ease: EASE_CINEMATIC,
                      }}
                      className="font-serif text-lg leading-relaxed font-light text-[#faf4f0]/90 sm:text-xl"
                    >
                      {line}
                    </motion.p>
                  ))}
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.9,
                    delay: prefersReducedMotion
                      ? 0.2
                      : 0.55 + siteConfig.letter.paragraphs.length * 0.24,
                    ease: EASE_CINEMATIC,
                  }}
                  className="mt-10 border-t border-[#ead3b1]/15 pt-6"
                >
                  <p className="whitespace-pre-line font-script text-2xl leading-snug text-[#ead3b1] sm:text-3xl">
                    {siteConfig.letter.signOff}
                  </p>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
