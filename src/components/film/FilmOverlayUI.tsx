"use client";

import React from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  RotateCcw,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { DIARY_PAGES } from "@/config/diaryPages";
import type { PhotoItem } from "@/config/photos";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { EASE_CINEMATIC } from "@/lib/animations";
import { getAspectRatioClass } from "@/lib/utils";

interface FilmOverlayUIProps {
  entered: boolean;
  introReady: boolean;
  flashLight: boolean;
  activePage: number;
  pageDirection: number;
  hoveredPhoto: PhotoItem | null;
  onEnter: () => void;
  onJumpToPage: (pageIndex: number) => void;
  onOpenViewer: (photo: PhotoItem) => void;
  onReplay: () => void;
}

export function FilmOverlayUI({
  entered,
  introReady,
  flashLight,
  activePage,
  pageDirection,
  hoveredPhoto,
  onEnter,
  onJumpToPage,
  onOpenViewer,
  onReplay,
}: FilmOverlayUIProps) {
  const safeIdx = Math.min(DIARY_PAGES.length - 1, Math.max(0, activePage));
  const currentPage = DIARY_PAGES[safeIdx];

  return (
    <>
      {/* Radiant champagne bloom during Cover -> Diary transition */}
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

      {/* COVER OVERLAY (Before opening Today's Diary) */}
      <AnimatePresence>
        {!entered && (
          <motion.div
            key="diary-cover-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{
              opacity: 0,
              transition: { duration: 0.85, ease: EASE_CINEMATIC },
            }}
            className="pointer-events-none fixed inset-0 z-30 flex flex-col items-center justify-between px-6 py-10 text-center sm:py-14"
          >
            <motion.p
              initial={{ opacity: 0, y: -8 }}
              animate={introReady ? { opacity: 0.85, y: 0 } : { opacity: 0 }}
              transition={{ duration: 1.0, delay: 0.4 }}
              className="text-[11px] font-medium tracking-[0.36em] text-[#ead3b1] uppercase"
            >
              {siteConfig.cover.eyebrow}
            </motion.p>

            <div className="pointer-events-auto mb-2 flex max-w-2xl flex-col items-center rounded-3xl border border-[#ead3b1]/20 bg-[#0a0308]/68 px-6 py-6 backdrop-blur-md shadow-[0_24px_70px_rgba(0,0,0,0.68)] sm:px-10 sm:py-7">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={
                  introReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }
                }
                transition={{ duration: 1.0, delay: 0.7, ease: EASE_CINEMATIC }}
                className="font-serif text-xl leading-relaxed font-light italic text-[#faf4f0] sm:text-2xl md:text-3xl"
              >
                &ldquo;{siteConfig.cover.line1}&rdquo;
              </motion.p>

              <motion.p
                initial={{ opacity: 0 }}
                animate={introReady ? { opacity: 0.92 } : { opacity: 0 }}
                transition={{ duration: 1.0, delay: 1.2 }}
                className="mt-2.5 font-script text-xl text-[#f3c6cf] sm:text-2xl"
              >
                {siteConfig.cover.line2}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={
                  introReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }
                }
                transition={{ duration: 0.9, delay: 1.6 }}
                className="mt-6"
              >
                <MagneticButton onClick={onEnter}>
                  <BookOpen className="h-3.5 w-3.5 text-[#ead3b1]" />
                  <span>{siteConfig.cover.cta}</span>
                </MagneticButton>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* INTERACTIVE 3D TURNING DIARY SPREAD (On Scroll, Every Page Switches Pic + Quote) */}
      {entered && (
        <div className="pointer-events-none fixed inset-0 z-20 flex flex-col items-center justify-center px-4 pt-16 pb-6 sm:px-8 sm:pt-10 sm:pb-10">
          {/* Live hovered background 3D photo whisper */}
          <AnimatePresence>
            {hoveredPhoto && (
              <motion.div
                key={hoveredPhoto.id}
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="mb-2 hidden rounded-full border border-[#f3c6cf]/35 bg-[#1b0713]/85 px-4 py-1 backdrop-blur-md sm:block"
              >
                <p className="font-serif text-xs italic text-[#faf4f0]">
                  &ldquo;{hoveredPhoto.caption}&rdquo;
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* 3D Page-Flipping Diary Container */}
          <div className="pointer-events-auto relative w-full max-w-[360px] perspective-[1800px] sm:max-w-3xl">
            <AnimatePresence mode="wait" custom={pageDirection}>
              <motion.article
                key={currentPage.pageNumber}
                custom={pageDirection}
                initial={{
                  opacity: 0,
                  rotateY: pageDirection >= 0 ? 22 : -22,
                  scale: 0.95,
                  x: pageDirection >= 0 ? 36 : -36,
                }}
                animate={{
                  opacity: 1,
                  rotateY: 0,
                  scale: 1,
                  x: 0,
                }}
                exit={{
                  opacity: 0,
                  rotateY: pageDirection >= 0 ? -22 : 22,
                  scale: 0.95,
                  x: pageDirection >= 0 ? -36 : 36,
                }}
                transition={{ duration: 0.55, ease: EASE_CINEMATIC }}
                style={{ transformStyle: "preserve-3d" }}
                className="relative grid overflow-hidden rounded-3xl border border-[#ead3b1]/30 bg-gradient-to-br from-[#230b19]/84 via-[#150610]/88 to-[#0b0308]/92 shadow-[0_30px_90px_rgba(0,0,0,0.82),0_0_45px_rgba(216,154,167,0.16)] backdrop-blur-xl md:grid-cols-12"
              >
                {/* Subtle Diary Spine Fold Shadow on Desktop */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-4 left-1/2 hidden w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[#ead3b1]/25 to-transparent shadow-[0_0_24px_rgba(0,0,0,0.9)] md:block"
                />

                {/* Left / Top Page: Today's Photograph */}
                <div className="relative flex flex-col items-center justify-center p-4 pb-2 sm:p-6 md:col-span-6 md:border-r md:border-[#ead3b1]/10">
                  <button
                    type="button"
                    onClick={() => onOpenViewer(currentPage.photo)}
                    aria-label={`Expand diary photograph ${currentPage.pageNumber}`}
                    className="group relative w-full max-w-[215px] cursor-pointer overflow-hidden rounded-2xl border border-[#ead3b1]/30 bg-[#12040c] p-1.5 shadow-[0_18px_45px_rgba(0,0,0,0.65)] transition-transform duration-500 hover:scale-[1.02] sm:max-w-[270px]"
                  >
                    <div
                      className={`relative w-full overflow-hidden rounded-xl ${getAspectRatioClass(
                        currentPage.photo.aspect === "tall"
                          ? "portrait"
                          : currentPage.photo.aspect
                      )}`}
                    >
                      <Image
                        src={currentPage.photo.src}
                        alt={currentPage.photo.alt}
                        fill
                        sizes="(max-width: 768px) 60vw, 270px"
                        className="object-cover object-[50%_20%] transition-transform duration-700 group-hover:scale-105"
                        priority
                      />
                    </div>

                    <span className="absolute right-3 bottom-3 flex h-7 w-7 items-center justify-center rounded-full border border-[#ead3b1]/40 bg-[#12050d]/80 text-[#ead3b1] opacity-80 backdrop-blur-md transition-opacity group-hover:opacity-100">
                      <Maximize2 className="h-3 w-3" />
                    </span>
                  </button>
                </div>

                {/* Right / Bottom Page: Diary Quote + Lakshmi Footprints + Page Controls */}
                <div className="relative flex flex-col items-center justify-between px-5 pt-2 pb-5 text-center sm:p-7 md:col-span-6 md:items-start md:text-left">
                  <div className="flex w-full items-center justify-between gap-2">
                    <span className="text-[10px] font-medium tracking-[0.22em] text-[#ead3b1] uppercase sm:tracking-[0.26em]">
                      {currentPage.chapterBadge}
                    </span>
                    <span className="shrink-0 whitespace-nowrap font-script text-base text-[#f3c6cf]/85">
                      Page {String(currentPage.pageNumber).padStart(2, "0")} /{" "}
                      {DIARY_PAGES.length}
                    </span>
                  </div>

                  <div className="my-3 flex flex-1 flex-col justify-center sm:my-5">
                    {currentPage.subline && (
                      <p className="mb-2 font-script text-lg text-[#f3c6cf] sm:text-xl">
                        {currentPage.subline}
                      </p>
                    )}

                    <blockquote className="font-serif text-lg leading-relaxed font-light italic text-[#faf4f0] sm:text-2xl">
                      &ldquo;{currentPage.quote}&rdquo;
                    </blockquote>

                    {currentPage.isFinale && (
                      <div className="mt-3 flex items-center justify-center gap-2 md:justify-start">
                        <span className="font-script text-xl text-[#ead3b1]">
                          — {siteConfig.myName}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Bottom Row: Lakshmi Footprints Crest + Page Turn Buttons */}
                  <div className="flex w-full items-center justify-between gap-3 border-t border-[#ead3b1]/12 pt-3">
                    <div className="flex items-center gap-2">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/images/lakshmi-cursor.png"
                        alt="Decorative Lakshmi Footprints"
                        draggable={false}
                        className="h-7 w-7 object-contain drop-shadow-[0_0_8px_rgba(234,211,177,0.75)]"
                      />
                      <span className="font-script text-sm text-[#ead3b1]/80">
                        For Swarna
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onJumpToPage(Math.max(0, safeIdx - 1))}
                        disabled={safeIdx === 0}
                        aria-label="Previous diary page"
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#ead3b1]/30 bg-[#240c1a]/80 text-[#faf4f0] transition-colors hover:border-[#ead3b1] disabled:cursor-not-allowed disabled:opacity-35"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>

                      {currentPage.isFinale ? (
                        <button
                          type="button"
                          onClick={onReplay}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#ead3b1]/45 bg-[#2e1022]/90 px-3.5 py-1.5 text-[10px] tracking-[0.2em] text-[#faf4f0] uppercase hover:border-[#ead3b1]"
                        >
                          <RotateCcw className="h-3 w-3 text-[#ead3b1]" />
                          <span>Replay</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            onJumpToPage(
                              Math.min(DIARY_PAGES.length - 1, safeIdx + 1)
                            )
                          }
                          aria-label="Next diary page"
                          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#ead3b1]/30 bg-[#240c1a]/80 text-[#faf4f0] transition-colors hover:border-[#ead3b1]"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>

          <p className="mt-2.5 text-[10px] tracking-[0.26em] text-[#ead3b1]/65 uppercase">
            Scroll softly to turn each page • Tap photo to enlarge
          </p>
        </div>
      )}
    </>
  );
}
