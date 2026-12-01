"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  RotateCcw,
  Shuffle,
  Sparkles,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import type { PhotoItem } from "@/config/photos";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { EASE_CINEMATIC } from "@/lib/animations";

interface FilmOverlayUIProps {
  entered: boolean;
  introReady: boolean;
  flashLight: boolean;
  activeScene: number;
  filmProgress: number;
  spotlightPhoto: PhotoItem;
  hoveredPhoto: PhotoItem | null;
  onEnter: () => void;
  onShuffleCast: () => void;
  onPrevPortrait: () => void;
  onNextPortrait: () => void;
  onExpandPortrait: () => void;
  onJumpToScene: (sceneIndex: number) => void;
  onReplay: () => void;
}

export function FilmOverlayUI({
  entered,
  introReady,
  flashLight,
  activeScene,
  filmProgress,
  spotlightPhoto,
  hoveredPhoto,
  onEnter,
  onShuffleCast,
  onPrevPortrait,
  onNextPortrait,
  onExpandPortrait,
  onJumpToScene,
  onReplay,
}: FilmOverlayUIProps) {
  // Synced note lines across scrolling scenes
  const tunnelQuoteIdx = Math.min(
    siteConfig.scene03.quotes.length - 1,
    Math.max(0, Math.floor((filmProgress - 1.5) * 2.8))
  );
  const tunnelQuote = siteConfig.scene03.quotes[tunnelQuoteIdx];

  const journeyBeatIdx = Math.min(
    siteConfig.scene06.beats.length - 1,
    Math.max(0, Math.floor((filmProgress - 4.4) * 3.6))
  );
  const currentBeat = siteConfig.scene06.beats[journeyBeatIdx];

  return (
    <>
      {/* Radiant light flash during Scene 01 -> 02 burst */}
      <AnimatePresence>
        {flashLight && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.85, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.35, times: [0, 0.28, 1], ease: "easeOut" }}
            className="pointer-events-none fixed inset-0 z-40 bg-[radial-gradient(circle,rgba(250,244,240,0.92)_0%,rgba(234,211,177,0.55)_38%,transparent_72%)]"
          />
        )}
      </AnimatePresence>

      {/* SCENE 01 OVERLAY (Before clicking Enter) */}
      <AnimatePresence>
        {!entered && (
          <motion.div
            key="scene01-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{
              opacity: 0,
              transition: { duration: 0.9, ease: EASE_CINEMATIC },
            }}
            className="pointer-events-none fixed inset-0 z-30 flex flex-col items-center justify-between px-6 py-10 text-center sm:py-14"
          >
            <motion.p
              initial={{ opacity: 0, y: -8 }}
              animate={introReady ? { opacity: 0.82, y: 0 } : { opacity: 0 }}
              transition={{ duration: 1.0, delay: 0.4 }}
              className="text-[11px] font-medium tracking-[0.36em] text-[#ead3b1] uppercase"
            >
              {siteConfig.scene01.eyebrow}
            </motion.p>

            <div className="pointer-events-auto mb-2 flex max-w-2xl flex-col items-center rounded-3xl border border-[#ead3b1]/15 bg-[#0a0308]/62 px-6 py-6 backdrop-blur-md shadow-[0_24px_70px_rgba(0,0,0,0.65)] sm:px-10 sm:py-7">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={
                  introReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }
                }
                transition={{ duration: 1.0, delay: 0.75, ease: EASE_CINEMATIC }}
                className="font-serif text-xl leading-relaxed font-light italic text-[#faf4f0] sm:text-2xl md:text-3xl"
              >
                &ldquo;{siteConfig.scene01.line1}&rdquo;
              </motion.p>

              <motion.p
                initial={{ opacity: 0 }}
                animate={introReady ? { opacity: 0.92 } : { opacity: 0 }}
                transition={{ duration: 1.0, delay: 1.25 }}
                className="mt-2.5 font-script text-xl text-[#f3c6cf] sm:text-2xl"
              >
                {siteConfig.scene01.line2}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={
                  introReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }
                }
                transition={{ duration: 0.9, delay: 1.65 }}
                className="mt-6"
              >
                <MagneticButton onClick={onEnter}>
                  <Sparkles className="h-3.5 w-3.5 text-[#ead3b1]" />
                  <span>{siteConfig.scene01.cta}</span>
                </MagneticButton>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SCENES 02 - 07 CINEMATIC HUD (Visible after Enter) */}
      {entered && (
        <div className="pointer-events-none fixed inset-0 z-20 flex flex-col justify-end px-5 py-7 sm:px-10 sm:py-9">
          {/* Animated "You are my Laxmi ❤️" + Lakshmi Footprints centered inside Golden Halo Crown (Scene 07) */}
          <AnimatePresence>
            {activeScene === 6 && (
              <motion.div
                key="laxmi-center-halo"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.6 }}
                className="pointer-events-none fixed inset-x-0 top-[47%] z-20 flex -translate-y-1/2 flex-col items-center justify-center px-6 text-center sm:top-[48%]"
              >
                <div className="relative flex flex-col items-center justify-center gap-3 px-8 py-5">
                  <motion.div
                    aria-hidden="true"
                    initial={{ scale: 0.2, opacity: 0 }}
                    animate={{
                      scale: [0.4, 1.25, 1.0, 1.15, 1.0],
                      opacity: [0, 0.85, 0.5, 0.72, 0.5],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      repeatType: "mirror",
                      ease: "easeInOut",
                    }}
                    className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(234,211,177,0.42)_0%,rgba(216,154,167,0.22)_45%,transparent_72%)] blur-2xl"
                  />

                  <motion.div
                    initial={{
                      opacity: 0,
                      y: 20,
                      scale: 0.78,
                      filter: "blur(10px)",
                    }}
                    animate={{
                      opacity: 1,
                      y: [0, -4, 0],
                      scale: 1,
                      filter: "blur(0px)",
                    }}
                    transition={{
                      opacity: { duration: 1.0, delay: 0.15, ease: EASE_CINEMATIC },
                      scale: { duration: 1.1, delay: 0.15, ease: EASE_CINEMATIC },
                      filter: { duration: 1.0, delay: 0.15, ease: EASE_CINEMATIC },
                      y: {
                        duration: 3.4,
                        delay: 1.2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      },
                    }}
                    className="relative flex flex-wrap items-center justify-center gap-2.5 font-serif text-3xl font-light italic text-[#faf4f0] drop-shadow-[0_4px_26px_rgba(234,211,177,0.75)] sm:text-5xl md:text-6xl"
                  >
                    <span>{siteConfig.scene07.headline}</span>
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{
                        scale: [0, 1.35, 0.92, 1.22, 1, 1.16, 1],
                      }}
                      transition={{
                        duration: 2.6,
                        delay: 0.4,
                        repeat: Infinity,
                        repeatDelay: 0.8,
                        ease: "easeInOut",
                      }}
                      className="inline-block not-italic"
                    >
                      ❤️
                    </motion.span>
                  </motion.div>

                  {/* Decorative Lakshmi Footprints right below "You are my Laxmi ❤️" */}
                  <motion.div
                    initial={{ opacity: 0, y: 14, scale: 0.7 }}
                    animate={{
                      opacity: 1,
                      y: [0, -5, 0],
                      scale: [1, 1.06, 1],
                    }}
                    transition={{
                      opacity: { duration: 0.9, delay: 0.55, ease: EASE_CINEMATIC },
                      y: {
                        duration: 3.2,
                        delay: 1.1,
                        repeat: Infinity,
                        ease: "easeInOut",
                      },
                      scale: {
                        duration: 3.2,
                        delay: 1.1,
                        repeat: Infinity,
                        ease: "easeInOut",
                      },
                    }}
                    className="relative h-12 w-12 sm:h-16 sm:w-16"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/images/lakshmi-cursor.png"
                      alt="Decorative Lakshmi Footprints"
                      draggable={false}
                      className="h-full w-full object-contain drop-shadow-[0_0_18px_rgba(234,211,177,0.85)]"
                    />
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Animated "Love You ❤️" emerging inside the heart constellation (Scene 08) */}
          <AnimatePresence>
            {activeScene === 7 && (
              <motion.div
                key="heart-center-love"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.6 }}
                className="pointer-events-none fixed inset-x-0 top-[29%] z-20 flex -translate-y-1/2 flex-col items-center justify-center text-center sm:top-[31%]"
              >
                <div className="relative flex items-center justify-center px-8 py-4">
                  {/* Expanding starburst rose-champagne aura */}
                  <motion.div
                    aria-hidden="true"
                    initial={{ scale: 0.15, opacity: 0 }}
                    animate={{
                      scale: [0.25, 1.25, 1.0, 1.12, 1.0],
                      opacity: [0, 0.85, 0.45, 0.7, 0.45],
                    }}
                    transition={{
                      duration: 3.6,
                      repeat: Infinity,
                      repeatType: "mirror",
                      ease: "easeInOut",
                    }}
                    className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(243,198,207,0.45)_0%,rgba(216,154,167,0.22)_45%,transparent_72%)] blur-xl"
                  />

                  {/* Animated blur-to-focus & letter-spacing condensation */}
                  <motion.div
                    initial={{
                      opacity: 0,
                      y: 22,
                      scale: 0.72,
                      letterSpacing: "0.28em",
                      filter: "blur(10px)",
                    }}
                    animate={{
                      opacity: 1,
                      y: [0, -4, 0],
                      scale: 1,
                      letterSpacing: "0.04em",
                      filter: "blur(0px)",
                    }}
                    transition={{
                      opacity: { duration: 1.0, delay: 0.15, ease: EASE_CINEMATIC },
                      scale: { duration: 1.1, delay: 0.15, ease: EASE_CINEMATIC },
                      letterSpacing: {
                        duration: 1.25,
                        delay: 0.15,
                        ease: EASE_CINEMATIC,
                      },
                      filter: { duration: 1.0, delay: 0.15, ease: EASE_CINEMATIC },
                      y: {
                        duration: 3.4,
                        delay: 1.2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      },
                    }}
                    className="relative flex items-center gap-2.5 font-serif text-3xl font-light italic text-[#faf4f0] drop-shadow-[0_4px_26px_rgba(243,198,207,0.75)] sm:text-5xl"
                  >
                    <span>Love You</span>
                    {/* Animated double-heartbeat ❤️ */}
                    <motion.span
                      initial={{ scale: 0, rotate: -18 }}
                      animate={{
                        scale: [0, 1.38, 0.92, 1.22, 1, 1.18, 1, 1.12, 1],
                        rotate: [0, 8, -4, 4, 0],
                      }}
                      transition={{
                        duration: 2.6,
                        delay: 0.45,
                        repeat: Infinity,
                        repeatDelay: 0.8,
                        ease: "easeInOut",
                      }}
                      className="inline-block not-italic"
                    >
                      ❤️
                    </motion.span>
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Bottom Poetic Note Lines & Interactive Controls */}
          <div className="flex flex-col items-center gap-3 text-center">
            {/* Live hovered photo quote whisper */}
            <AnimatePresence>
              {hoveredPhoto && activeScene !== 4 && (
                <motion.div
                  key={hoveredPhoto.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.25 }}
                  className="rounded-full border border-[#f3c6cf]/35 bg-[#1b0713]/82 px-5 py-1.5 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.55)]"
                >
                  <p className="font-serif text-sm italic text-[#faf4f0] sm:text-base">
                    &ldquo;{hoveredPhoto.caption}&rdquo;
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence mode="wait">
              {activeScene <= 1 && (
                <motion.div
                  key="hud-s2"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.7, ease: EASE_CINEMATIC }}
                  className="pointer-events-auto max-w-xl rounded-2xl border border-[#ead3b1]/18 bg-[#0b0309]/65 px-6 py-4 backdrop-blur-md"
                >
                  <h2 className="font-serif text-2xl font-light text-[#faf4f0] sm:text-3xl">
                    {siteConfig.scene02.heading}
                  </h2>
                  <p className="mt-1.5 font-serif text-base italic text-[#f3c6cf]/92 sm:text-lg">
                    &ldquo;{siteConfig.scene02.quote}&rdquo;
                  </p>
                  <button
                    type="button"
                    onClick={() => onJumpToScene(2)}
                    className="mt-3 inline-flex cursor-pointer items-center gap-2 text-[10px] tracking-[0.26em] text-[#ead3b1]/85 uppercase hover:text-[#faf4f0]"
                  >
                    <span>{siteConfig.scene02.subheading}</span>
                    <ChevronDown className="h-3.5 w-3.5 animate-bounce" />
                  </button>
                </motion.div>
              )}

              {activeScene === 2 && (
                <motion.div
                  key={`hud-s3-${tunnelQuoteIdx}`}
                  initial={{ opacity: 0, y: 18, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -12, filter: "blur(4px)" }}
                  transition={{ duration: 0.65, ease: EASE_CINEMATIC }}
                  className="max-w-xl rounded-2xl border border-[#ead3b1]/18 bg-[#0b0309]/65 px-6 py-4 backdrop-blur-md"
                >
                  <p className="font-script text-lg text-[#ead3b1]">
                    {siteConfig.scene03.heading},
                  </p>
                  <h2 className="mt-1 font-serif text-xl leading-snug font-light italic text-[#faf4f0] sm:text-2xl">
                    &ldquo;{tunnelQuote}&rdquo;
                  </h2>
                </motion.div>
              )}

              {activeScene === 3 && (
                <motion.div
                  key="hud-s4"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.7, ease: EASE_CINEMATIC }}
                  className="pointer-events-auto flex max-w-xl flex-col items-center gap-2.5 rounded-2xl border border-[#ead3b1]/18 bg-[#0b0309]/68 px-6 py-4 backdrop-blur-md"
                >
                  <h2 className="font-serif text-lg leading-relaxed font-light italic text-[#faf4f0] sm:text-2xl">
                    &ldquo;{siteConfig.scene04.heading}&rdquo;
                  </h2>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <span className="text-xs text-[#f3c6cf]/85">
                      {siteConfig.scene04.subheading}
                    </span>
                    <button
                      type="button"
                      onClick={onShuffleCast}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#ead3b1]/35 bg-[#240c1a]/80 px-3.5 py-1 text-[10px] tracking-[0.22em] text-[#ead3b1] uppercase transition-colors hover:border-[#ead3b1]/75"
                    >
                      <Shuffle className="h-3 w-3" />
                      <span>Shuffle Stars</span>
                    </button>
                  </div>
                </motion.div>
              )}

              {activeScene === 4 && (
                <motion.div
                  key={`hud-s5-${spotlightPhoto.id}`}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.65, ease: EASE_CINEMATIC }}
                  className="pointer-events-auto max-w-xl rounded-2xl border border-[#ead3b1]/22 bg-[#0b0309]/72 px-6 py-4 backdrop-blur-md"
                >
                  <p className="font-serif text-xl leading-snug font-light italic text-[#faf4f0] sm:text-2xl">
                    &ldquo;{siteConfig.scene05.message}&rdquo;
                  </p>
                  <p className="mt-1.5 font-serif text-sm italic text-[#ead3b1]/90 sm:text-base">
                    {spotlightPhoto.caption}
                  </p>
                  <p className="mt-1 font-script text-lg text-[#f3c6cf]">
                    {siteConfig.scene05.whisper}
                  </p>

                  <div className="mt-3 flex items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={onPrevPortrait}
                      aria-label="Previous portrait"
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#ead3b1]/30 bg-[#240c1a]/80 text-[#faf4f0] hover:border-[#ead3b1]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={onExpandPortrait}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#ead3b1]/30 bg-[#240c1a]/80 px-3.5 py-1 text-[10px] tracking-[0.2em] text-[#ead3b1] uppercase hover:border-[#ead3b1]"
                    >
                      <Maximize2 className="h-3 w-3" />
                      <span>View Fullscreen</span>
                    </button>
                    <button
                      type="button"
                      onClick={onNextPortrait}
                      aria-label="Next portrait"
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#ead3b1]/30 bg-[#240c1a]/80 text-[#faf4f0] hover:border-[#ead3b1]"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </motion.div>
              )}

              {activeScene === 5 && currentBeat && (
                <motion.div
                  key={`hud-s6-${journeyBeatIdx}`}
                  initial={{ opacity: 0, y: 18, filter: "blur(5px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -12, filter: "blur(4px)" }}
                  transition={{ duration: 0.65, ease: EASE_CINEMATIC }}
                  className="max-w-xl rounded-2xl border border-[#ead3b1]/20 bg-[#0b0309]/68 px-6 py-4 backdrop-blur-md"
                >
                  <h2 className="font-serif text-2xl font-light text-[#faf4f0] sm:text-3xl">
                    {currentBeat.title}
                  </h2>
                  <p className="mt-1.5 font-serif text-base italic text-[#faf4f0]/90 sm:text-lg">
                    &ldquo;{currentBeat.caption}&rdquo;
                  </p>
                  {currentBeat.whisper && (
                    <p className="mt-1.5 font-script text-lg text-[#f3c6cf]">
                      {currentBeat.whisper}
                    </p>
                  )}
                  {currentBeat.date && (
                    <p className="mt-1 text-[10px] tracking-[0.24em] text-[#ead3b1]/70 uppercase">
                      {currentBeat.date}
                    </p>
                  )}
                </motion.div>
              )}

              {activeScene === 6 && (
                <motion.div
                  key="hud-s7-laxmi"
                  initial={{ opacity: 0, y: 18, filter: "blur(5px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -12, filter: "blur(4px)" }}
                  transition={{ duration: 0.7, ease: EASE_CINEMATIC }}
                  className="max-w-xl rounded-2xl border border-[#ead3b1]/22 bg-[#0b0309]/68 px-6 py-4 backdrop-blur-md"
                >
                  <p className="font-serif text-lg leading-relaxed font-light italic text-[#faf4f0]/92 sm:text-2xl">
                    &ldquo;{siteConfig.scene07.caption}&rdquo;
                  </p>
                  <p className="mt-1.5 font-script text-xl text-[#ead3b1]">
                    {siteConfig.scene07.whisper}
                  </p>
                </motion.div>
              )}

              {activeScene === 7 && (
                <motion.div
                  key="hud-s8"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.85, ease: EASE_CINEMATIC }}
                  className="pointer-events-auto mb-2 flex max-w-2xl flex-col items-center rounded-3xl border border-[#ead3b1]/22 bg-[#0a0308]/72 px-6 py-5 backdrop-blur-md shadow-[0_24px_75px_rgba(0,0,0,0.65)] sm:px-9 sm:py-6"
                >
                  <h2 className="font-serif text-2xl leading-snug font-light text-[#faf4f0] sm:text-4xl">
                    {siteConfig.scene08.primaryLine}
                  </h2>
                  <p className="mt-2 font-serif text-lg font-light italic text-[#f3c6cf] sm:text-xl">
                    {siteConfig.scene08.secondaryLine}
                  </p>
                  <p className="mt-2 font-script text-xl text-[#ead3b1]">
                    — {siteConfig.myName}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                    <MagneticButton onClick={onReplay} className="px-6 py-2.5">
                      <RotateCcw className="h-3.5 w-3.5 text-[#ead3b1]" />
                      <span>{siteConfig.scene08.cta}</span>
                    </MagneticButton>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      )}
    </>
  );
}
