"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteConfig } from "@/config/site";
import { DIARY_PAGES } from "@/config/diaryPages";
import { photos, type PhotoItem } from "@/config/photos";
import type { FilmStateRef } from "@/components/film/PhotoPlane3D";
import { FilmOverlayUI } from "@/components/film/FilmOverlayUI";
import { PhotoViewer } from "@/components/gallery/PhotoViewer";
import { ParticleSystem } from "@/components/effects/ParticleSystem";
import { FloatingPetals } from "@/components/effects/FloatingPetals";
import { CustomCursor } from "@/components/effects/CustomCursor";
import { CursorGlow } from "@/components/effects/CursorGlow";
import { TouchSparkles } from "@/components/effects/TouchSparkles";
import {
  MusicPlayer,
  type MusicPlayerHandle,
} from "@/components/music/MusicPlayer";
import { WebGLErrorBoundary } from "@/components/ui/WebGLErrorBoundary";
import { useMousePosition } from "@/hooks/useMousePosition";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const UniverseFilmScene = dynamic(
  () => import("@/components/film/UniverseFilmScene"),
  {
    ssr: false,
    loading: () => <div className="h-full w-full bg-[#070206]" />,
  }
);

export function UniverseExperience() {
  const [entered, setEntered] = useState(false);
  const [introReady, setIntroReady] = useState(false);
  const [flashLight, setFlashLight] = useState(false);
  const [activePage, setActivePage] = useState(0);
  const [pageDirection, setPageDirection] = useState(1);
  const [filmProgress, setFilmProgress] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [viewerPhoto, setViewerPhoto] = useState<PhotoItem | null>(null);

  const prevPageRef = useRef(0);
  const filmStateRef = useRef<FilmStateRef>({
    progress: 0,
    introArrive: 0,
    explosionBurst: 0,
  });

  const scrollTrackRef = useRef<HTMLDivElement>(null);
  const musicRef = useRef<MusicPlayerHandle>(null);
  const lenisRef = useRef<Lenis | null>(null);

  const { isMobile, isLowPower } = useDeviceCapabilities();
  const prefersReducedMotion = useReducedMotion();
  const mouseRef = useMousePosition(true);

  const hoveredPhoto = useMemo(
    () => (hoveredIndex !== null ? photos[hoveredIndex] ?? null : null),
    [hoveredIndex]
  );

  const orderedDiaryPhotos = useMemo(
    () => DIARY_PAGES.map((p) => p.photo),
    []
  );

  // Opening cover portrait arrival timeline
  useEffect(() => {
    if (entered) return;

    filmStateRef.current.progress = 0;
    filmStateRef.current.explosionBurst = 0;
    filmStateRef.current.introArrive = prefersReducedMotion ? 1 : 0;

    const tl = gsap.timeline();
    if (!prefersReducedMotion) {
      tl.to(filmStateRef.current, {
        introArrive: 1,
        duration: 2.2,
        ease: "power2.out",
      });
    }

    const readyTimer = window.setTimeout(
      () => setIntroReady(true),
      prefersReducedMotion ? 100 : 300
    );

    return () => {
      tl.kill();
      window.clearTimeout(readyTimer);
    };
  }, [entered, prefersReducedMotion]);

  // Lock page scroll until Open Today's Diary is clicked
  useEffect(() => {
    document.body.style.overflow = entered ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [entered]);

  const totalPages = DIARY_PAGES.length;

  // Lenis + GSAP ScrollTrigger: scrolling continuously switches diary pages (0..23) & 3D backdrop (1..5)
  useEffect(() => {
    if (!entered || !scrollTrackRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    let lenis: Lenis | null = null;
    let tickFn: ((time: number) => void) | null = null;

    if (!prefersReducedMotion) {
      lenis = new Lenis({
        duration: 1.25,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.4,
      });
      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);

      tickFn = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(tickFn);
      gsap.ticker.lagSmoothing(0);
    }

    const ctx = gsap.context(() => {
      gsap.to(filmStateRef.current, {
        progress: 5,
        ease: "none",
        scrollTrigger: {
          trigger: scrollTrackRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: prefersReducedMotion ? 0 : 0.75,
          onUpdate: (self) => {
            // Map scroll 0..1 smoothly to 3D choreography 1..5 and diary page 0..23
            const p = 1 + self.progress * 4;
            filmStateRef.current.progress = p;
            setFilmProgress(self.progress);

            const nextPage = Math.min(
              totalPages - 1,
              Math.max(0, Math.round(self.progress * (totalPages - 1)))
            );
            if (nextPage !== prevPageRef.current) {
              setPageDirection(nextPage > prevPageRef.current ? 1 : -1);
              prevPageRef.current = nextPage;
              setActivePage(nextPage);
            }
          },
        },
      });
    }, scrollTrackRef);

    return () => {
      ctx.revert();
      if (tickFn) gsap.ticker.remove(tickFn);
      lenis?.destroy();
      lenisRef.current = null;
    };
  }, [entered, prefersReducedMotion, totalPages]);

  const jumpToPage = (pageIndex: number) => {
    const clamped = Math.min(totalPages - 1, Math.max(0, pageIndex));
    const maxScroll =
      document.documentElement.scrollHeight - window.innerHeight;
    const targetY = (clamped / (totalPages - 1)) * Math.max(0, maxScroll);

    if (lenisRef.current) {
      lenisRef.current.scrollTo(targetY, { duration: 1.05 });
    } else {
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  };

  // Keyboard page navigation (ArrowDown / ArrowRight / ArrowUp / ArrowLeft)
  useEffect(() => {
    if (!entered || viewerPhoto) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === "PageDown") {
        e.preventDefault();
        jumpToPage(activePage + 1);
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        jumpToPage(activePage - 1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [entered, activePage, viewerPhoto]);

  const handleEnter = () => {
    musicRef.current?.startFromUserInteraction();
    setFlashLight(true);

    gsap.to(filmStateRef.current, {
      explosionBurst: 1,
      duration: prefersReducedMotion ? 0.2 : 1.4,
      ease: "power3.out",
    });

    window.setTimeout(() => {
      prevPageRef.current = 0;
      setActivePage(0);
      setPageDirection(1);
      filmStateRef.current.progress = 1;
      setEntered(true);
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }, prefersReducedMotion ? 150 : 550);

    window.setTimeout(() => {
      setFlashLight(false);
    }, 1350);
  };

  const handleReplay = () => {
    lenisRef.current?.scrollTo(0, { immediate: true });
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    prevPageRef.current = 0;
    filmStateRef.current.progress = 0;
    filmStateRef.current.explosionBurst = 0;
    filmStateRef.current.introArrive = 0;
    setFilmProgress(0);
    setActivePage(0);
    setIntroReady(false);
    setEntered(false);
  };

  const handleSelectPhotoIn3D = (index: number) => {
    if (!entered) return;
    setViewerPhoto(photos[index] ?? null);
  };

  return (
    <div className="relative min-h-screen w-full bg-[#070206] text-[#faf4f0]">
      {/* Persistent Full-Screen 3D Cosmic Background */}
      <div className="fixed inset-0 z-0">
        <WebGLErrorBoundary
          fallback={
            <div className="flex h-full w-full items-center justify-center bg-[#070206] px-6 text-center font-serif text-xl italic text-[#f3c6cf]">
              Today&apos;s Diary — crafted exclusively for {siteConfig.herName}.
            </div>
          }
        >
          <UniverseFilmScene
            castPhotos={photos}
            filmStateRef={filmStateRef}
            mouseRef={mouseRef}
            spotlightIndex={0}
            isMobile={isMobile}
            isLowPower={isLowPower}
            reducedMotion={prefersReducedMotion}
            onHoverIndexChange={setHoveredIndex}
            onSelectPhoto={handleSelectPhotoIn3D}
          />
        </WebGLErrorBoundary>
      </div>

      {/* Subtle Film Grain & Atmospheric Vignette */}
      <div
        aria-hidden="true"
        className="film-grain pointer-events-none fixed inset-0 z-10 opacity-45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 bg-[radial-gradient(circle_at_center,transparent_45%,rgba(5,1,4,0.68)_100%)]"
      />

      {/* Interactive Cursor, Glow, Particles, Petals, and Lakshmi Touch Trails */}
      <CursorGlow mouseRef={mouseRef} />
      <CustomCursor mouseRef={mouseRef} />
      <TouchSparkles />
      <ParticleSystem mouseRef={mouseRef} />
      {entered && <FloatingPetals />}

      {/* Top Luminous Diary Progress Ribbon */}
      {entered && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed top-0 right-0 left-0 z-40 h-[2px] bg-[#faf4f0]/10"
        >
          <div
            style={{ width: `${filmProgress * 100}%` }}
            className="h-full bg-gradient-to-r from-[#d89aa7] via-[#ead3b1] to-[#f3c6cf] shadow-[0_0_12px_rgba(234,211,177,0.85)] transition-[width] duration-75"
          />
        </div>
      )}

      {/* Minimal Chapter Quick-Jump Dots (Desktop) */}
      {entered && (
        <nav
          aria-label="Diary chapters"
          className="fixed top-1/2 right-4 z-30 hidden -translate-y-1/2 flex-col items-end gap-3 sm:flex sm:right-6"
        >
          {[
            { label: "About Her Eyes", page: 0 },
            { label: "My Lakshmi", page: 5 },
            { label: "Deep Compliments", page: 10 },
            { label: "Written In Stars", page: 15 },
            { label: "My Favourite", page: 23 },
          ].map((item) => {
            const isCurrent =
              DIARY_PAGES[activePage]?.chapterBadge ===
                DIARY_PAGES[item.page]?.chapterBadge;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => jumpToPage(item.page)}
                aria-label={`Jump to ${item.label}`}
                className="group flex cursor-pointer items-center gap-2.5 py-0.5 focus-visible:outline-2 focus-visible:outline-[#ead3b1]"
              >
                <span className="hidden translate-x-2 text-[10px] tracking-[0.24em] text-[#ead3b1]/0 uppercase transition-all duration-300 group-hover:translate-x-0 group-hover:text-[#ead3b1]/85 lg:inline">
                  {item.label}
                </span>
                <span
                  className={`rounded-full border transition-all duration-300 ${
                    isCurrent
                      ? "h-2.5 w-2.5 border-[#f7e7ce] bg-[#f3c6cf] shadow-[0_0_12px_rgba(243,198,207,0.9)]"
                      : "h-1.5 w-1.5 border-[#ead3b1]/55 bg-[#ead3b1]/15 group-hover:scale-150"
                  }`}
                />
              </button>
            );
          })}
        </nav>
      )}

      {/* 3D Page-Flipping Diary Overlay */}
      <FilmOverlayUI
        entered={entered}
        introReady={introReady}
        flashLight={flashLight}
        activePage={activePage}
        pageDirection={pageDirection}
        hoveredPhoto={hoveredPhoto}
        onEnter={handleEnter}
        onJumpToPage={jumpToPage}
        onOpenViewer={setViewerPhoto}
        onReplay={handleReplay}
      />

      {/* Scroll Track: 24 smooth page-turn checkpoints */}
      <div
        ref={scrollTrackRef}
        aria-hidden="true"
        className="pointer-events-none relative z-0 w-full"
      >
        {DIARY_PAGES.map((page) => (
          <section
            key={page.pageNumber}
            id={`diary-page-${page.pageNumber}`}
            className="h-[55vh] w-full"
          />
        ))}
      </div>

      {/* Fullscreen High-Res Photo Viewer */}
      <PhotoViewer
        photos={orderedDiaryPhotos}
        selectedPhoto={viewerPhoto}
        onClose={() => setViewerPhoto(null)}
        onSelect={setViewerPhoto}
      />

      {/* Persistent Romantic Music Player */}
      <MusicPlayer ref={musicRef} visible={entered} />
    </div>
  );
}
