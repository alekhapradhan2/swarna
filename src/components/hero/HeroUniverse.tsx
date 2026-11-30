"use client";

import React, { useRef } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { siteConfig } from "@/config/site";
import { heroPhotos } from "@/config/photos";
import type { MouseState } from "@/hooks/useMousePosition";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { EASE_CINEMATIC } from "@/lib/animations";
import { WebGLErrorBoundary } from "@/components/ui/WebGLErrorBoundary";

const HeroScene3D = dynamic(() => import("@/components/hero/HeroScene3D"), {
  ssr: false,
  loading: () => <div className="h-full w-full bg-[#090308]" />,
});

interface HeroUniverseProps {
  mouseRef: React.RefObject<MouseState>;
  entered: boolean;
}

function HeroAnimatedFallback() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden">
      <div className="grid max-w-md grid-cols-2 gap-3.5 px-6 opacity-55">
        {heroPhotos.slice(0, 4).map((photo, idx) => (
          <motion.div
            key={photo.id}
            animate={{ y: idx % 2 === 0 ? [-6, 8, -6] : [8, -6, 8] }}
            transition={{
              duration: 5 + idx * 0.7,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-[#ead3b1]/30 shadow-2xl"
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width: 768px) 42vw, 240px"
              className="object-cover object-[50%_22%]"
              priority={idx < 2}
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function HeroUniverse({ mouseRef, entered }: HeroUniverseProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { isMobile, isLowPower } = useDeviceCapabilities();
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const copyY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, -70]
  );
  const copyOpacity = useTransform(
    scrollYProgress,
    [0, 0.75],
    prefersReducedMotion ? [1, 1] : [1, 0]
  );
  const sceneScale = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [1, 1] : [1, 1.08]
  );

  const scrollToGalaxy = () => {
    const el = document.getElementById("chapter-galaxy");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      id="chapter-hero"
      aria-label="Chapter 2: Enter Her Universe"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-gradient-to-b from-[#13050e] via-[#0c030a] to-[#090308]"
    >
      {/* Subtle radial glow behind center copy */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(124,45,81,0.3)_0%,rgba(36,12,26,0.2)_42%,transparent_72%)]"
      />

      {/* Full 3D Floating Photo Universe on BOTH Desktop and Mobile */}
      <motion.div
        style={{ scale: sceneScale }}
        className="absolute inset-0 z-0"
      >
        <WebGLErrorBoundary fallback={<HeroAnimatedFallback />}>
          <HeroScene3D
            mouseRef={mouseRef}
            isMobile={isMobile}
            isLowPower={isLowPower}
            reducedMotion={prefersReducedMotion}
          />
        </WebGLErrorBoundary>
      </motion.div>

      {/* Vignette for crystal-clear typography contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(circle_at_center,rgba(9,3,8,0.58)_0%,rgba(9,3,8,0.2)_50%,rgba(9,3,8,0.72)_100%)]"
      />

      {/* Foreground Center Copy with scroll parallax */}
      <motion.div
        style={{ y: copyY, opacity: copyOpacity }}
        className="relative z-20 mx-auto max-w-3xl px-6 text-center"
      >
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={entered ? { opacity: 0.84, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.9, delay: 0.25, ease: EASE_CINEMATIC }}
          className="mb-5 text-[11px] font-medium tracking-[0.34em] text-[#ead3b1] uppercase"
        >
          {siteConfig.hero.chapter}
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
          animate={
            entered
              ? { opacity: 1, y: 0, filter: "blur(0px)" }
              : { opacity: 0, y: 24, filter: "blur(8px)" }
          }
          transition={{ duration: 1.15, delay: 0.45, ease: EASE_CINEMATIC }}
          className="font-serif text-4xl leading-[1.08] font-light text-[#faf4f0] sm:text-6xl md:text-7xl"
        >
          {siteConfig.hero.heading}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={entered ? { opacity: 0.88, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 1.0, delay: 0.7, ease: EASE_CINEMATIC }}
          className="mx-auto mt-6 max-w-xl font-serif text-lg font-light italic text-[#f3c6cf] sm:text-2xl"
        >
          {siteConfig.hero.supporting}
        </motion.p>
      </motion.div>

      {/* Scroll invitation */}
      <motion.button
        type="button"
        onClick={scrollToGalaxy}
        aria-label="Scroll to Her Little Galaxy"
        initial={{ opacity: 0 }}
        animate={entered ? { opacity: 0.82 } : { opacity: 0 }}
        transition={{ duration: 1.0, delay: 1.15 }}
        className="group absolute bottom-9 left-1/2 z-20 flex -translate-x-1/2 cursor-pointer flex-col items-center gap-2 text-[11px] tracking-[0.28em] text-[#ead3b1]/90 uppercase transition-opacity hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ead3b1]"
      >
        <span>{siteConfig.hero.scrollHint}</span>
        <motion.span
          animate={prefersReducedMotion ? undefined : { y: [0, 6, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="h-4 w-4 text-[#ead3b1]" />
        </motion.span>
      </motion.button>
    </section>
  );
}
