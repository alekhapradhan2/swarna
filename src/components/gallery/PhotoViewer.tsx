"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { PhotoItem } from "@/config/photos";
import { EASE_CINEMATIC } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface PhotoViewerProps {
  photos: PhotoItem[];
  selectedPhoto: PhotoItem | null;
  onClose: () => void;
  onSelect: (photo: PhotoItem) => void;
}

export function PhotoViewer({
  photos,
  selectedPhoto,
  onClose,
  onSelect,
}: PhotoViewerProps) {
  const prefersReducedMotion = useReducedMotion();
  const touchStartX = useRef<number | null>(null);

  const currentIndex = selectedPhoto
    ? photos.findIndex((p) => p.id === selectedPhoto.id)
    : -1;

  const goPrev = () => {
    if (currentIndex < 0) return;
    const prevIdx = (currentIndex - 1 + photos.length) % photos.length;
    onSelect(photos[prevIdx]);
  };

  const goNext = () => {
    if (currentIndex < 0) return;
    const nextIdx = (currentIndex + 1) % photos.length;
    onSelect(photos[nextIdx]);
  };

  useEffect(() => {
    if (!selectedPhoto) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedPhoto, currentIndex]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    if (Math.abs(delta) > 45) {
      if (delta > 0) goPrev();
      else goNext();
    }
    touchStartX.current = null;
  };

  return (
    <AnimatePresence>
      {selectedPhoto && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Photograph viewer: ${selectedPhoto.caption}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: EASE_CINEMATIC }}
          onClick={onClose}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#090308]/92 px-4 py-6 backdrop-blur-xl sm:px-10"
        >
          {/* Top bar */}
          <div
            className="mb-4 flex w-full max-w-5xl items-center justify-between text-xs tracking-[0.25em] text-[#ead3b1]/85 uppercase"
            onClick={(e) => e.stopPropagation()}
          >
            <span>
              {String(currentIndex + 1).padStart(2, "0")} /{" "}
              {String(photos.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close photograph viewer"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#ead3b1]/30 bg-[#240c1a]/75 text-[#faf4f0] transition-colors hover:border-[#ead3b1]/80 hover:bg-[#3a152a] focus-visible:outline-2 focus-visible:outline-[#ead3b1]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Main framed photo */}
          <div
            className="relative flex w-full max-w-4xl flex-1 items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Prev Button */}
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous photograph"
              className="absolute left-0 z-20 hidden h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-[#ead3b1]/25 bg-[#1b0813]/75 text-[#faf4f0] backdrop-blur-md transition-all hover:border-[#ead3b1]/70 hover:bg-[#341125] focus-visible:outline-2 focus-visible:outline-[#ead3b1] sm:flex"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <AnimatePresence mode="wait">
              <motion.div
                key={selectedPhoto.id}
                layoutId={`photo-frame-${selectedPhoto.id}`}
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.94, filter: "blur(6px)" }
                }
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.96, filter: "blur(4px)" }
                }
                transition={{ duration: 0.45, ease: EASE_CINEMATIC }}
                className="relative flex max-h-[68vh] w-full max-w-2xl items-center justify-center overflow-hidden rounded-2xl border border-[#ead3b1]/30 bg-[#14050e] p-2 shadow-[0_30px_90px_rgba(0,0,0,0.85),0_0_50px_rgba(216,154,167,0.18)]"
              >
                <div className="relative h-[56vh] w-full overflow-hidden rounded-xl sm:h-[62vh]">
                  <Image
                    src={selectedPhoto.src}
                    alt={selectedPhoto.alt}
                    fill
                    sizes="(max-width: 768px) 92vw, 720px"
                    className="object-contain"
                    priority
                  />
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Next Button */}
            <button
              type="button"
              onClick={goNext}
              aria-label="Next photograph"
              className="absolute right-0 z-20 hidden h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-[#ead3b1]/25 bg-[#1b0813]/75 text-[#faf4f0] backdrop-blur-md transition-all hover:border-[#ead3b1]/70 hover:bg-[#341125] focus-visible:outline-2 focus-visible:outline-[#ead3b1] sm:flex"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Caption + mobile nav controls */}
          <div
            className="mt-5 flex max-w-xl flex-col items-center text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="font-serif text-xl font-light italic text-[#faf4f0] sm:text-2xl">
              {selectedPhoto.caption}
            </p>
            {selectedPhoto.note && (
              <p className="mt-1.5 font-script text-lg text-[#f3c6cf]">
                {selectedPhoto.note}
              </p>
            )}

            <div className="mt-4 flex items-center gap-4 sm:hidden">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous photograph"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#ead3b1]/30 bg-[#240c1a]/80 text-[#faf4f0]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="text-[11px] tracking-[0.2em] text-[#ead3b1]/70 uppercase">
                Swipe
              </span>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next photograph"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#ead3b1]/30 bg-[#240c1a]/80 text-[#faf4f0]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
