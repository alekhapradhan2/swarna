"use client";

import React, { useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ChevronLeft, ChevronRight, Sparkles, X } from "lucide-react";
import { siteConfig, type LittleThingItem } from "@/config/site";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { EASE_CINEMATIC } from "@/lib/animations";
import { getAspectRatioClass, seededRandom } from "@/lib/utils";

const HANDWRITTEN_WHISPERS = [
  "my favourite light",
  "magic in a glance",
  "effortless grace",
  "kept forever",
  "all my heart",
];

function CelestialKeepsakeCard({
  item,
  index,
  onExpand,
}: {
  item: LittleThingItem;
  index: number;
  onExpand: (index: number) => void;
}) {
  const rowRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const { isTouch, hasFinePointer } = useDeviceCapabilities();
  const prefersReducedMotion = useReducedMotion();

  const canTilt = hasFinePointer && !isTouch && !prefersReducedMotion;
  const isReversed = index % 2 === 1;

  // Scroll-linked parallax across both mobile and desktop
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start end", "end start"],
  });

  const frameY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [28, -28]
  );
  const frameScale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    prefersReducedMotion ? [1, 1, 1] : [0.93, 1.03, 0.95]
  );
  const frameScrollRotate = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    prefersReducedMotion
      ? [0, 0, 0]
      : isReversed
        ? [2.2, 0, -1.8]
        : [-2.2, 0, 1.8]
  );
  const backingRotate = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion
      ? [0, 0]
      : isReversed
        ? [7, -4]
        : [-7, 4]
  );
  const copyY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [-14, 14]
  );

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!canTilt || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 10, ry: px * 12 });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  const whisper = HANDWRITTEN_WHISPERS[index % HANDWRITTEN_WHISPERS.length];

  return (
    <motion.article
      ref={rowRef}
      initial={
        prefersReducedMotion
          ? { opacity: 0 }
          : { opacity: 0, y: 40, filter: "blur(8px)" }
      }
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.22 }}
      transition={{ duration: 0.95, ease: EASE_CINEMATIC }}
      className={`relative grid items-center gap-12 md:grid-cols-12 md:gap-16 ${
        isReversed ? "md:[&>*:first-child]:order-2" : ""
      }`}
    >
      {/* Layered Celestial Photograph Frame */}
      <motion.div
        style={{ y: frameY, scale: frameScale, rotate: frameScrollRotate }}
        className="relative md:col-span-6"
      >
        <div
          ref={frameRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="group relative mx-auto max-w-[360px] perspective-[1100px] sm:max-w-[400px]"
        >
          {/* Animated ambient dusty-rose nebula */}
          <motion.div
            aria-hidden="true"
            animate={
              prefersReducedMotion
                ? undefined
                : { scale: [0.96, 1.06, 0.96], opacity: [0.45, 0.78, 0.45] }
            }
            transition={{
              duration: 6 + index * 0.7,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute -inset-6 rounded-full bg-[radial-gradient(circle,rgba(216,154,167,0.26)_0%,rgba(182,149,192,0.12)_45%,transparent_72%)] blur-2xl"
          />

          {/* Slowly rotating dashed astronomical orbit ring behind the photo */}
          <motion.div
            aria-hidden="true"
            animate={prefersReducedMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
            className="pointer-events-none absolute top-1/2 left-1/2 h-[112%] w-[112%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#ead3b1]/18"
          >
            <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#f7e7ce] shadow-[0_0_12px_rgba(247,231,206,0.9)]" />
            <span className="absolute -bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#f3c6cf] shadow-[0_0_10px_rgba(243,198,207,0.85)]" />
          </motion.div>

          {/* Secondary offset glass card creating multi-plane 3D depth */}
          <motion.div
            aria-hidden="true"
            style={{ rotate: backingRotate }}
            className="pointer-events-none absolute inset-1 rounded-3xl border border-[#ead3b1]/20 bg-gradient-to-br from-[#3a152a]/55 to-[#160610]/70 backdrop-blur-md shadow-[0_20px_55px_rgba(0,0,0,0.5)]"
          />

          {/* Interactive Main Photograph Card */}
          <motion.button
            type="button"
            onClick={() => onExpand(index)}
            aria-label={`View ${item.title} photograph`}
            animate={
              tilt.rx !== 0 || tilt.ry !== 0
                ? { rotateX: tilt.rx, rotateY: tilt.ry, y: 0 }
                : prefersReducedMotion
                  ? undefined
                  : {
                      y: [0, -8, 0],
                      rotateZ:
                        index % 2 === 0 ? [-0.7, 0.7, -0.7] : [0.7, -0.7, 0.7],
                    }
            }
            whileHover={prefersReducedMotion ? undefined : { scale: 1.025 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
            transition={
              tilt.rx !== 0 || tilt.ry !== 0
                ? { type: "spring", stiffness: 220, damping: 22 }
                : {
                    duration: 5.5 + index * 0.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }
            }
            className="relative block w-full cursor-pointer overflow-hidden rounded-2xl border border-[#ead3b1]/35 bg-[#190813] p-2.5 text-left shadow-[0_26px_80px_rgba(0,0,0,0.72),0_0_35px_rgba(216,154,167,0.16)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ead3b1]"
          >
            <div
              className={`relative w-full overflow-hidden rounded-xl ${getAspectRatioClass(
                item.aspect
              )}`}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 86vw, 400px"
                className="object-cover object-[50%_22%] transition-transform duration-1000 ease-out group-hover:scale-105"
              />

              {/* Soft inner vignette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090308]/55 via-transparent to-transparent"
              />

              {/* Periodic diagonal starlight shimmer sweep */}
              {!prefersReducedMotion && (
                <motion.div
                  aria-hidden="true"
                  animate={{ x: ["-140%", "210%"] }}
                  transition={{
                    duration: 3.2,
                    repeat: Infinity,
                    repeatDelay: 4.5 + index * 0.8,
                    ease: "easeInOut",
                  }}
                  className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-[#faf4f0]/16 to-transparent"
                />
              )}
            </div>
          </motion.button>

          {/* Floating handwritten glass note */}
          <motion.div
            aria-hidden="true"
            animate={
              prefersReducedMotion
                ? undefined
                : { y: [0, 5, 0], rotate: isReversed ? [2, -1, 2] : [-2, 1, -2] }
            }
            transition={{
              duration: 5 + index * 0.4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className={`pointer-events-none absolute -bottom-4 z-20 rounded-full border border-[#ead3b1]/35 bg-[#1b0814]/88 px-4 py-1.5 shadow-[0_12px_30px_rgba(0,0,0,0.6)] backdrop-blur-md ${
              isReversed ? "left-4 sm:-left-4" : "right-4 sm:-right-4"
            }`}
          >
            <span className="font-script text-lg text-[#f3c6cf]">
              {whisper}
            </span>
          </motion.div>
        </div>
      </motion.div>

      {/* Animated Editorial Message Column */}
      <motion.div style={{ y: copyY }} className="md:col-span-6">
        <div
          className={`mx-auto max-w-md rounded-2xl border border-[#ead3b1]/15 bg-[#180712]/55 p-7 text-center backdrop-blur-md shadow-[0_18px_55px_rgba(0,0,0,0.45)] sm:p-9 md:border-transparent md:bg-transparent md:p-2 md:shadow-none md:backdrop-blur-none ${
            isReversed ? "md:text-right" : "md:text-left"
          }`}
        >
          <div
            className={`inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.32em] text-[#ead3b1]/90 uppercase ${
              isReversed ? "md:flex-row-reverse" : ""
            }`}
          >
            <motion.span
              animate={
                prefersReducedMotion
                  ? undefined
                  : { scale: [1, 1.3, 1], opacity: [0.65, 1, 0.65] }
              }
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
            >
              <Sparkles className="h-3.5 w-3.5 text-[#f3c6cf]" />
            </motion.span>
            <span>{item.label}</span>
          </div>

          <h3 className="mt-4 font-serif text-3xl font-light text-[#faf4f0] sm:text-4xl">
            {item.title}
          </h3>

          {/* Expanding golden hairline */}
          <motion.div
            initial={prefersReducedMotion ? undefined : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, delay: 0.2, ease: EASE_CINEMATIC }}
            style={{
              transformOrigin: isReversed ? "right center" : "left center",
            }}
            className={`mx-auto my-5 h-px w-20 bg-gradient-to-r from-[#ead3b1]/75 via-[#f3c6cf]/55 to-transparent ${
              isReversed ? "md:mr-0 md:ml-auto" : "md:mx-0"
            }`}
          />

          <p className="font-serif text-xl leading-relaxed font-light italic text-[#f3c6cf]/92 sm:text-2xl">
            &ldquo;{item.message}&rdquo;
          </p>

          <button
            type="button"
            onClick={() => onExpand(index)}
            className="mt-5 inline-flex cursor-pointer items-center gap-2 text-[11px] tracking-[0.24em] text-[#ead3b1]/75 uppercase transition-colors hover:text-[#faf4f0]"
          >
            <span>Tap frame to linger</span>
          </button>
        </div>
      </motion.div>
    </motion.article>
  );
}

export function LittleThings() {
  const prefersReducedMotion = useReducedMotion();
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const items = siteConfig.littleThings.items;

  const floatingDust = useMemo(
    () =>
      Array.from({ length: 20 }, (_, i) => ({
        id: i,
        left: `${6 + seededRandom(i + 41) * 88}%`,
        top: `${4 + seededRandom(i + 81) * 92}%`,
        size: 2 + seededRandom(i + 121) * 2.8,
        duration: 4 + seededRandom(i + 161) * 4,
        delay: seededRandom(i + 201) * 3,
      })),
    []
  );

  const activeItem =
    expandedIndex !== null ? items[expandedIndex] ?? null : null;

  const stepModal = (dir: number) => {
    if (expandedIndex === null) return;
    setExpandedIndex((expandedIndex + dir + items.length) % items.length);
  };

  return (
    <section
      id="chapter-little-things"
      aria-label="Chapter 4: The Little Things I Love"
      className="relative overflow-hidden bg-gradient-to-b from-[#0b0309] via-[#190814] to-[#0d040a] px-6 py-24 sm:py-32"
    >
      {/* Drifting ambient lavender & rose auroras */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { x: [-20, 20, -20], y: [-10, 15, -10] }
        }
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-1/6 -right-24 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(182,149,192,0.16)_0%,transparent_70%)] blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { x: [20, -20, 20], y: [15, -15, 15] }
        }
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute bottom-1/5 -left-24 h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(216,154,167,0.16)_0%,transparent_70%)] blur-3xl"
      />

      {/* Floating twinkling stardust inside section */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {floatingDust.map((mote) => (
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
                : { opacity: [0.15, 0.78, 0.15], y: [0, -14, 0] }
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
            className="absolute rounded-full bg-[#ead3b1] shadow-[0_0_8px_rgba(234,211,177,0.65)]"
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Section header */}
        <motion.div
          initial={
            prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 22 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.9, ease: EASE_CINEMATIC }}
          className="mx-auto mb-20 max-w-2xl text-center sm:mb-28"
        >
          <p className="mb-3 text-[11px] font-medium tracking-[0.34em] text-[#ead3b1] uppercase">
            {siteConfig.littleThings.chapter}
          </p>
          <h2 className="font-serif text-4xl font-light text-[#faf4f0] sm:text-5xl md:text-6xl">
            {siteConfig.littleThings.heading}
          </h2>
          <p className="mt-4 text-sm leading-relaxed font-light text-[#faf4f0]/75 sm:text-base">
            {siteConfig.littleThings.subheading}
          </p>
        </motion.div>

        {/* Keepsake Constellation Rows */}
        <div className="space-y-24 sm:space-y-32">
          {items.map((item, index) => (
            <CelestialKeepsakeCard
              key={item.id}
              item={item}
              index={index}
              onExpand={setExpandedIndex}
            />
          ))}
        </div>
      </div>

      {/* Expandable Keepsake Lightbox */}
      <AnimatePresence>
        {activeItem && expandedIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={() => setExpandedIndex(null)}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
              const delta = endX - touchStartX.current;
              if (Math.abs(delta) > 40) stepModal(delta < 0 ? 1 : -1);
              touchStartX.current = null;
            }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#090308]/92 px-4 py-6 backdrop-blur-xl"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="mb-4 flex w-full max-w-2xl items-center justify-between text-xs tracking-[0.26em] text-[#ead3b1]/85 uppercase"
            >
              <span>{activeItem.label}</span>
              <button
                type="button"
                onClick={() => setExpandedIndex(null)}
                aria-label="Close photograph"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#ead3b1]/30 bg-[#240c1a]/80 text-[#faf4f0]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4, ease: EASE_CINEMATIC }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-xl items-center justify-center overflow-hidden rounded-2xl border border-[#ead3b1]/30 bg-[#14050e] p-2 shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
            >
              <div className="relative h-[56vh] w-full overflow-hidden rounded-xl sm:h-[60vh]">
                <Image
                  src={activeItem.image}
                  alt={activeItem.title}
                  fill
                  sizes="(max-width: 768px) 92vw, 600px"
                  className="object-contain"
                />
              </div>
            </motion.div>

            <div
              onClick={(e) => e.stopPropagation()}
              className="mt-5 flex max-w-lg flex-col items-center text-center"
            >
              <p className="font-serif text-xl font-light italic text-[#f3c6cf] sm:text-2xl">
                &ldquo;{activeItem.message}&rdquo;
              </p>
              <div className="mt-4 flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => stepModal(-1)}
                  aria-label="Previous detail"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#ead3b1]/30 bg-[#240c1a]/80 text-[#faf4f0]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <span className="text-[11px] tracking-[0.22em] text-[#ead3b1]/75 uppercase">
                  0{expandedIndex + 1} / 0{items.length}
                </span>
                <button
                  type="button"
                  onClick={() => stepModal(1)}
                  aria-label="Next detail"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#ead3b1]/30 bg-[#240c1a]/80 text-[#faf4f0]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
