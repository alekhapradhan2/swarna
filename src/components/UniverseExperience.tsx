"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { IntroScreen } from "@/components/intro/IntroScreen";
import { HeroUniverse } from "@/components/hero/HeroUniverse";
import { FloatingGallery } from "@/components/gallery/FloatingGallery";
import { LittleThings } from "@/components/sections/LittleThings";
import { MemoryTimeline } from "@/components/sections/MemoryTimeline";
import { LoveLetter } from "@/components/sections/LoveLetter";
import { FinalSurprise } from "@/components/sections/FinalSurprise";
import { ParticleSystem } from "@/components/effects/ParticleSystem";
import { FloatingPetals } from "@/components/effects/FloatingPetals";
import { CustomCursor } from "@/components/effects/CustomCursor";
import { CursorGlow } from "@/components/effects/CursorGlow";
import { TouchSparkles } from "@/components/effects/TouchSparkles";
import {
  MusicPlayer,
  type MusicPlayerHandle,
} from "@/components/music/MusicPlayer";
import { useMousePosition } from "@/hooks/useMousePosition";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const CHAPTER_NAV = [
  { id: "chapter-hero", label: "Universe" },
  { id: "chapter-galaxy", label: "Galaxy" },
  { id: "chapter-little-things", label: "Little Things" },
  { id: "chapter-memories", label: "Soft Focus" },
  { id: "chapter-letter", label: "Letter" },
  { id: "chapter-final", label: "Forever" },
];

export function UniverseExperience() {
  const [entered, setEntered] = useState(false);
  const [experienceKey, setExperienceKey] = useState(0);
  const musicRef = useRef<MusicPlayerHandle>(null);
  const lenisRef = useRef<Lenis | null>(null);

  const prefersReducedMotion = useReducedMotion();
  const mouseRef = useMousePosition(true);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  // Lock background scroll while Chapter 01 (The Secret) is covering the screen
  useEffect(() => {
    document.body.style.overflow = entered ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [entered]);

  // Lenis smooth scrolling synced with GSAP ScrollTrigger
  useEffect(() => {
    if (!entered || prefersReducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [entered, prefersReducedMotion, experienceKey]);

  const handleUnlockAudio = () => {
    musicRef.current?.startFromUserInteraction();
  };

  const handleEnterUniverse = () => {
    setEntered(true);
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  };

  const handleRestart = () => {
    lenisRef.current?.scrollTo(0, { immediate: true });
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    setEntered(false);
    setExperienceKey((k) => k + 1);
  };

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { duration: 1.3 });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-[#090308] text-[#faf4f0]">
      {/* Atmospheric Desktop & Mobile Interactive Layers */}
      <CursorGlow mouseRef={mouseRef} />
      <CustomCursor mouseRef={mouseRef} />
      <TouchSparkles />
      <ParticleSystem mouseRef={mouseRef} />
      {entered && <FloatingPetals />}

      {/* Chapter 01: The Secret (Initial Surprise Overlay) */}
      <IntroScreen
        visible={!entered}
        onComplete={handleEnterUniverse}
        onUnlockAudio={handleUnlockAudio}
      />

      {/* Luminous Top Scroll Progress Ribbon */}
      {entered && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX: smoothProgress, transformOrigin: "left center" }}
          className="pointer-events-none fixed top-0 right-0 left-0 z-40 h-[2px] bg-gradient-to-r from-[#d89aa7] via-[#ead3b1] to-[#f3c6cf] shadow-[0_0_12px_rgba(234,211,177,0.75)]"
        />
      )}

      {/* Subtle Constellation Side Navigation (Desktop) */}
      {entered && (
        <nav
          aria-label="Chapter navigation"
          className="fixed top-1/2 right-5 z-30 hidden -translate-y-1/2 flex-col items-end gap-3 lg:flex"
        >
          {CHAPTER_NAV.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              aria-label={`Jump to ${item.label}`}
              className="group flex cursor-pointer items-center gap-2.5 py-0.5 focus-visible:outline-2 focus-visible:outline-[#ead3b1]"
            >
              <span className="translate-x-2 text-[10px] tracking-[0.25em] text-[#ead3b1]/0 uppercase transition-all duration-300 group-hover:translate-x-0 group-hover:text-[#ead3b1]/85">
                {item.label}
              </span>
              <span className="h-1.5 w-1.5 rounded-full border border-[#ead3b1]/60 bg-[#ead3b1]/20 transition-all duration-300 group-hover:scale-150 group-hover:bg-[#f3c6cf] group-hover:shadow-[0_0_10px_rgba(243,198,207,0.85)]" />
            </button>
          ))}
        </nav>
      )}

      {/* Main Cinematic Chapters (02 -> 07) */}
      <main key={experienceKey} className="relative z-10 w-full">
        <HeroUniverse mouseRef={mouseRef} entered={entered} />
        <FloatingGallery mouseRef={mouseRef} />
        <LittleThings />
        <MemoryTimeline />
        <LoveLetter />
        <FinalSurprise onRestart={handleRestart} />
      </main>

      {/* Persistent Romantic Music Player */}
      <MusicPlayer ref={musicRef} visible={entered} />
    </div>
  );
}
