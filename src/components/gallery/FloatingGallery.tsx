"use client";

import React, { useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Layers,
  Orbit,
  Shuffle,
  Sparkles,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  photos,
  shuffleGalaxyPhotos,
  type PhotoCategory,
  type PhotoItem,
} from "@/config/photos";
import type { MouseState } from "@/hooks/useMousePosition";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { EASE_CINEMATIC } from "@/lib/animations";
import { getAspectRatioClass } from "@/lib/utils";
import { PhotoViewer } from "@/components/gallery/PhotoViewer";
import { WebGLErrorBoundary } from "@/components/ui/WebGLErrorBoundary";

const FloatingGalleryScene = dynamic(
  () => import("@/components/gallery/FloatingGalleryScene"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center text-xs tracking-[0.28em] text-[#ead3b1]/60 uppercase">
        Awakening the starfield...
      </div>
    ),
  }
);

const CATEGORIES: Array<{ id: PhotoCategory | "all"; label: string }> = [
  { id: "all", label: "All Stars" },
  { id: "favourites", label: "Favourites" },
  { id: "portraits", label: "Portraits" },
  { id: "candid", label: "Candid" },
  { id: "golden-hour", label: "Golden Hour" },
  { id: "quiet-moments", label: "Quiet Moments" },
];

interface FloatingGalleryProps {
  mouseRef: React.RefObject<MouseState>;
}

/**
 * Interactive 3D Perspective Orbit Deck (works as an alternate animated view
 * on both mobile & desktop, and also serves as WebGL fallback).
 */
function OrbitDeck3D({
  items,
  onSelect,
}: {
  items: PhotoItem[];
  onSelect: (photo: PhotoItem) => void;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const safeIdx = activeIndex % Math.max(items.length, 1);

  const step = (dir: number) => {
    setActiveIndex((prev) => (prev + dir + items.length) % items.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    if (Math.abs(delta) > 36) {
      step(delta < 0 ? 1 : -1);
    }
    touchStartX.current = null;
  };

  const windowOffsets = [-2, -1, 0, 1, 2];

  return (
    <div
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative flex h-[540px] w-full flex-col items-center justify-center overflow-hidden px-4 sm:h-[600px]"
    >
      <div className="relative flex h-[410px] w-full max-w-3xl items-center justify-center perspective-[1200px] sm:h-[460px]">
        {windowOffsets.map((offset) => {
          const itemIdx = (safeIdx + offset + items.length) % items.length;
          const photo = items[itemIdx];
          if (!photo) return null;
          const isCenter = offset === 0;
          const absOffset = Math.abs(offset);

          return (
            <motion.button
              key={`${photo.id}-${offset}`}
              type="button"
              onClick={() => (isCenter ? onSelect(photo) : step(offset))}
              animate={{
                x: offset * (absOffset === 1 ? 128 : 220),
                scale: isCenter ? 1 : absOffset === 1 ? 0.8 : 0.62,
                rotateY: offset * -20,
                z: isCenter ? 80 : -absOffset * 90,
                opacity: isCenter ? 1 : absOffset === 1 ? 0.65 : 0.25,
              }}
              transition={{ type: "spring", stiffness: 220, damping: 26 }}
              style={{
                zIndex: 20 - absOffset,
                transformStyle: "preserve-3d",
              }}
              className={`absolute w-[62vw] max-w-[265px] cursor-pointer overflow-hidden rounded-2xl border bg-[#190813]/90 p-2 text-left shadow-[0_24px_70px_rgba(0,0,0,0.75)] ${
                isCenter
                  ? "border-[#ead3b1]/65 shadow-[0_0_45px_rgba(216,154,167,0.28)]"
                  : "border-[#ead3b1]/20"
              }`}
            >
              <div
                className={`relative w-full overflow-hidden rounded-xl ${getAspectRatioClass(
                  photo.aspect === "tall" ? "portrait" : photo.aspect
                )}`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 768px) 62vw, 265px"
                  className="object-cover object-[50%_22%]"
                />
              </div>
              {isCenter && (
                <p className="mt-2.5 truncate px-1 pb-1 text-center font-serif text-sm italic text-[#faf4f0]/90">
                  {photo.caption}
                </p>
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Controls */}
      <div className="mt-4 flex items-center gap-4">
        <button
          type="button"
          onClick={() => step(-1)}
          aria-label="Previous star"
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#ead3b1]/30 bg-[#240c1a]/80 text-[#faf4f0] transition-colors hover:border-[#ead3b1]/75"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <span className="text-xs tracking-[0.25em] text-[#ead3b1]/85 uppercase">
          {String(safeIdx + 1).padStart(2, "0")} /{" "}
          {String(items.length).padStart(2, "0")}
        </span>
        <button
          type="button"
          onClick={() => step(1)}
          aria-label="Next star"
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#ead3b1]/30 bg-[#240c1a]/80 text-[#faf4f0] transition-colors hover:border-[#ead3b1]/75"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

export function FloatingGallery({ mouseRef }: FloatingGalleryProps) {
  const [galleryPhotos, setGalleryPhotos] = useState<PhotoItem[]>(photos);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoItem | null>(null);
  const [activeCategory, setActiveCategory] = useState<PhotoCategory | "all">(
    "all"
  );
  const [viewMode, setViewMode] = useState<"galaxy" | "deck">("galaxy");

  const { isMobile, isTouch, isLowPower } = useDeviceCapabilities();
  const prefersReducedMotion = useReducedMotion();

  const hoveredPhoto = useMemo(
    () => galleryPhotos.find((p) => p.id === hoveredId) ?? null,
    [galleryPhotos, hoveredId]
  );

  const filteredPhotos = useMemo(
    () =>
      activeCategory === "all"
        ? galleryPhotos
        : galleryPhotos.filter((p) => p.category === activeCategory),
    [activeCategory, galleryPhotos]
  );

  const handleShuffle = () => {
    setGalleryPhotos((prev) => shuffleGalaxyPhotos(prev));
  };

  return (
    <section
      id="chapter-galaxy"
      aria-label="Chapter 3: Her Little Galaxy"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-gradient-to-b from-[#090308] via-[#150610] to-[#0b0309] py-20 sm:py-24"
    >
      {/* Ambient nebula backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(166,85,116,0.18)_0%,rgba(46,19,38,0.14)_42%,transparent_75%)]"
      />

      {/* Editorial Header */}
      <div className="relative z-20 mx-auto max-w-3xl px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 0.78, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.85, ease: EASE_CINEMATIC }}
          className="mb-3 text-[11px] font-medium tracking-[0.34em] text-[#ead3b1] uppercase"
        >
          {siteConfig.galaxy.chapter}
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.95, delay: 0.1, ease: EASE_CINEMATIC }}
          className="font-serif text-4xl font-light text-[#faf4f0] sm:text-5xl md:text-6xl"
        >
          {siteConfig.galaxy.heading}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 0.8, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.95, delay: 0.2, ease: EASE_CINEMATIC }}
          className="mx-auto mt-4 max-w-xl text-sm leading-relaxed font-light text-[#faf4f0]/75 sm:text-base"
        >
          {siteConfig.galaxy.subheading}
        </motion.p>

        {/* Mood filters + Shuffle + 3D Mode Switch */}
        <div className="mt-7 flex flex-col items-center gap-3">
          <div
            role="tablist"
            aria-label="Filter galaxy photographs"
            className="flex flex-wrap items-center justify-center gap-2"
          >
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-[11px] tracking-[0.2em] uppercase transition-all duration-300 focus-visible:outline-2 focus-visible:outline-[#ead3b1] ${
                    active
                      ? "border-[#ead3b1]/70 bg-[#ead3b1]/15 text-[#faf4f0] shadow-[0_0_18px_rgba(234,211,177,0.2)]"
                      : "border-[#ead3b1]/15 bg-transparent text-[#faf4f0]/55 hover:border-[#ead3b1]/40 hover:text-[#faf4f0]/90"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={handleShuffle}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#ead3b1]/25 bg-[#240c1a]/75 px-3.5 py-1.5 text-[11px] tracking-[0.2em] text-[#ead3b1] uppercase transition-all hover:border-[#ead3b1]/65 hover:bg-[#341125]"
            >
              <Shuffle className="h-3 w-3" />
              <span>Shuffle Stars ({galleryPhotos.length})</span>
            </button>

            <button
              type="button"
              onClick={() =>
                setViewMode((m) => (m === "galaxy" ? "deck" : "galaxy"))
              }
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#f3c6cf]/25 bg-[#240c1a]/75 px-3.5 py-1.5 text-[11px] tracking-[0.2em] text-[#f3c6cf] uppercase transition-all hover:border-[#f3c6cf]/65 hover:bg-[#341125]"
            >
              {viewMode === "galaxy" ? (
                <>
                  <Layers className="h-3 w-3" />
                  <span>3D Orbit Deck</span>
                </>
              ) : (
                <>
                  <Orbit className="h-3 w-3" />
                  <span>3D Galaxy</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* 3D Galaxy Canvas (Both Desktop & Mobile!) or 3D Orbit Deck */}
      <div className="relative z-10 mt-6 w-full">
        {viewMode === "deck" ? (
          <OrbitDeck3D items={filteredPhotos} onSelect={setSelectedPhoto} />
        ) : (
          <div className="relative h-[64vh] min-h-[460px] w-full sm:h-[74vh] sm:min-h-[540px]">
            <WebGLErrorBoundary
              fallback={
                <OrbitDeck3D items={filteredPhotos} onSelect={setSelectedPhoto} />
              }
            >
              <FloatingGalleryScene
                items={galleryPhotos}
                mouseRef={mouseRef}
                hoveredId={hoveredId}
                activeCategory={activeCategory}
                isMobile={isMobile}
                isLowPower={isLowPower}
                reducedMotion={prefersReducedMotion}
                onHoverChange={setHoveredId}
                onSelectPhoto={setSelectedPhoto}
              />
            </WebGLErrorBoundary>

            {/* Hover caption whisper */}
            <AnimatePresence>
              {hoveredPhoto && (
                <motion.div
                  key={hoveredPhoto.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.3 }}
                  className="pointer-events-none absolute bottom-14 left-1/2 z-20 -translate-x-1/2 rounded-full border border-[#ead3b1]/30 bg-[#14050e]/85 px-6 py-2.5 text-center backdrop-blur-md shadow-[0_12px_40px_rgba(0,0,0,0.55)]"
                >
                  <p className="font-serif text-base italic text-[#faf4f0]">
                    {hoveredPhoto.caption}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Floating exploration indicator */}
      <div className="relative z-20 mt-3 flex items-center justify-center px-6">
        <div className="inline-flex items-center gap-2.5 rounded-full border border-[#ead3b1]/20 bg-[#1c0814]/70 px-5 py-2 text-center text-[11px] tracking-[0.22em] text-[#ead3b1]/85 uppercase backdrop-blur-md">
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#f3c6cf]" />
          <span>
            {viewMode === "deck"
              ? "Swipe cards or tap center frame to expand"
              : isMobile || isTouch
                ? "Drag to drift through 78 stars • Tap any frame"
                : siteConfig.galaxy.floatingHint}
          </span>
        </div>
      </div>

      {/* Fullscreen Cinematic Photo Viewer */}
      <PhotoViewer
        photos={galleryPhotos}
        selectedPhoto={selectedPhoto}
        onClose={() => setSelectedPhoto(null)}
        onSelect={setSelectedPhoto}
      />
    </section>
  );
}
