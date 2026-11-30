"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FILM_SCENES, siteConfig } from "@/config/site";
import { photos, shuffleGalaxyPhotos, type PhotoItem } from "@/config/photos";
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

function buildCast(pool: PhotoItem[]): PhotoItem[] {
  const lead: PhotoItem = {
    id: "lead-smile",
    src: siteConfig.scene01.leadImage,
    alt: "Lead photograph of Swarna",
    caption: "Your smile is my whole world to me.",
    category: "favourites",
    aspect: "tall",
    position: { x: 0, y: 0, z: 0 },
  };
  // Include all photos from the gallery alongside the lead smile photo
  const rest = pool.filter((p) => p.src !== lead.src);
  return [lead, ...rest];
}

export function UniverseExperience() {
  const [entered, setEntered] = useState(false);
  const [introReady, setIntroReady] = useState(false);
  const [flashLight, setFlashLight] = useState(false);
  const [activeScene, setActiveScene] = useState(0);
  const [filmProgress, setFilmProgress] = useState(0);
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [viewerPhoto, setViewerPhoto] = useState<PhotoItem | null>(null);
  const [castPhotos, setCastPhotos] = useState<PhotoItem[]>(() =>
    buildCast(photos)
  );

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

  const spotlightPhoto = useMemo(
    () => castPhotos[spotlightIndex % castPhotos.length] ?? castPhotos[0],
    [castPhotos, spotlightIndex]
  );

  const hoveredPhoto = useMemo(
    () => (hoveredIndex !== null ? castPhotos[hoveredIndex] ?? null : null),
    [castPhotos, hoveredIndex]
  );

  // Scene 01 entrance arrival GSAP timeline
  useEffect(() => {
    if (entered) return;

    filmStateRef.current.progress = 0;
    filmStateRef.current.explosionBurst = 0;
    filmStateRef.current.introArrive = prefersReducedMotion ? 1 : 0;

    const tl = gsap.timeline();
    if (!prefersReducedMotion) {
      tl.to(filmStateRef.current, {
        introArrive: 1,
        duration: 2.4,
        ease: "power2.out",
      });
    }

    const readyTimer = window.setTimeout(
      () => setIntroReady(true),
      prefersReducedMotion ? 100 : 350
    );

    return () => {
      tl.kill();
      window.clearTimeout(readyTimer);
    };
  }, [entered, prefersReducedMotion]);

  // Lock page scroll until Enter is clicked
  useEffect(() => {
    document.body.style.overflow = entered ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [entered]);

  // Lenis + GSAP ScrollTrigger driving continuous 3D camera & photo progress (0..6)
  useEffect(() => {
    if (!entered || !scrollTrackRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    let lenis: Lenis | null = null;
    let tickFn: ((time: number) => void) | null = null;

    if (!prefersReducedMotion) {
      lenis = new Lenis({
        duration: 1.35,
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
        progress: 7,
        ease: "none",
        scrollTrigger: {
          trigger: scrollTrackRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: prefersReducedMotion ? 0 : 0.85,
          onUpdate: (self) => {
            const p = self.progress * 7;
            filmStateRef.current.progress = p;
            setFilmProgress(p);
            const sceneIdx = Math.min(
              FILM_SCENES.length - 1,
              Math.max(0, Math.round(p))
            );
            setActiveScene(sceneIdx);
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
  }, [entered, prefersReducedMotion]);

  const jumpToScene = (sceneIndex: number) => {
    const clamped = Math.min(FILM_SCENES.length - 1, Math.max(0, sceneIndex));
    const maxScroll =
      document.documentElement.scrollHeight - window.innerHeight;
    const targetY = (clamped / 7) * Math.max(0, maxScroll);

    if (lenisRef.current) {
      lenisRef.current.scrollTo(targetY, { duration: 1.4 });
    } else {
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  };

  // Keyboard scene navigation (ArrowDown / ArrowUp / PageDown / PageUp)
  useEffect(() => {
    if (!entered || viewerPhoto) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === "PageDown") {
        e.preventDefault();
        jumpToScene(activeScene + 1);
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        jumpToScene(activeScene - 1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [entered, activeScene, viewerPhoto]);

  const handleEnter = () => {
    musicRef.current?.startFromUserInteraction();
    setFlashLight(true);

    gsap.to(filmStateRef.current, {
      explosionBurst: 1,
      duration: prefersReducedMotion ? 0.2 : 1.55,
      ease: "power3.out",
    });

    window.setTimeout(() => {
      setEntered(true);
      setActiveScene(1);
      window.setTimeout(() => {
        jumpToScene(1);
      }, 90);
    }, prefersReducedMotion ? 150 : 620);

    window.setTimeout(() => {
      setFlashLight(false);
    }, 1450);
  };

  const handleReplay = () => {
    lenisRef.current?.scrollTo(0, { immediate: true });
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    filmStateRef.current.progress = 0;
    filmStateRef.current.explosionBurst = 0;
    filmStateRef.current.introArrive = 0;
    setFilmProgress(0);
    setActiveScene(0);
    setIntroReady(false);
    setEntered(false);
  };

  const handleShuffleCast = () => {
    const shuffled = shuffleGalaxyPhotos(photos);
    setCastPhotos(buildCast(shuffled));
  };

  const handleSelectPhotoIn3D = (index: number) => {
    setSpotlightIndex(index);
    if (!entered) return;
    if (activeScene === 4) {
      // Clicking spotlighted portrait opens full-res viewer
      setViewerPhoto(castPhotos[index] ?? null);
    } else {
      // Otherwise bring chosen photo smoothly to Scene 05 Cinematic Portrait
      jumpToScene(4);
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-[#070206] text-[#faf4f0]">
      {/* Persistent Full-Screen 3D Film Canvas */}
      <div className="fixed inset-0 z-0">
        <WebGLErrorBoundary
          fallback={
            <div className="flex h-full w-full items-center justify-center bg-[#070206] px-6 text-center font-serif text-xl italic text-[#f3c6cf]">
              A Universe Made Of You — crafted for {siteConfig.herName}.
            </div>
          }
        >
          <UniverseFilmScene
            castPhotos={castPhotos}
            filmStateRef={filmStateRef}
            mouseRef={mouseRef}
            spotlightIndex={spotlightIndex}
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

      {/* Interactive Cursor, Glow, Particles, Petals, and Click Compliments */}
      <CursorGlow mouseRef={mouseRef} />
      <CustomCursor mouseRef={mouseRef} />
      <TouchSparkles />
      <ParticleSystem mouseRef={mouseRef} />
      {entered && <FloatingPetals />}

      {/* Top Luminous Film Progress Bar */}
      {entered && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed top-0 right-0 left-0 z-40 h-[2px] bg-[#faf4f0]/10"
        >
          <div
            style={{ width: `${(filmProgress / 7) * 100}%` }}
            className="h-full bg-gradient-to-r from-[#d89aa7] via-[#ead3b1] to-[#f3c6cf] shadow-[0_0_12px_rgba(234,211,177,0.85)] transition-[width] duration-75"
          />
        </div>
      )}

      {/* Minimal Scene Navigation Dots */}
      {entered && (
        <nav
          aria-label="Film scenes"
          className="fixed top-1/2 right-4 z-30 flex -translate-y-1/2 flex-col items-end gap-3 sm:right-6"
        >
          {FILM_SCENES.map((scene) => {
            const isCurrent = activeScene === scene.index;
            return (
              <button
                key={scene.id}
                type="button"
                onClick={() => jumpToScene(scene.index)}
                aria-label={`Jump to ${scene.title}`}
                className="group flex cursor-pointer items-center gap-2.5 py-0.5 focus-visible:outline-2 focus-visible:outline-[#ead3b1]"
              >
                <span className="hidden translate-x-2 text-[10px] tracking-[0.24em] text-[#ead3b1]/0 uppercase transition-all duration-300 group-hover:translate-x-0 group-hover:text-[#ead3b1]/85 lg:inline">
                  {scene.title}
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

      {/* Editorial Scene Typography & Controls Overlay */}
      <FilmOverlayUI
        entered={entered}
        introReady={introReady}
        flashLight={flashLight}
        activeScene={activeScene}
        filmProgress={filmProgress}
        spotlightPhoto={spotlightPhoto}
        hoveredPhoto={hoveredPhoto}
        onEnter={handleEnter}
        onShuffleCast={handleShuffleCast}
        onPrevPortrait={() =>
          setSpotlightIndex(
            (i) => (i - 1 + castPhotos.length) % castPhotos.length
          )
        }
        onNextPortrait={() =>
          setSpotlightIndex((i) => (i + 1) % castPhotos.length)
        }
        onExpandPortrait={() => setViewerPhoto(spotlightPhoto)}
        onJumpToScene={jumpToScene}
        onReplay={handleReplay}
      />

      {/* Continuous Scroll Track (7 x 100vh cinematic stages) */}
      <div
        ref={scrollTrackRef}
        aria-hidden="true"
        className="pointer-events-none relative z-0 w-full"
      >
        {FILM_SCENES.map((scene) => (
          <section
            key={scene.id}
            id={scene.id}
            className="h-screen w-full"
          />
        ))}
      </div>

      {/* Fullscreen High-Res Photo Viewer */}
      <PhotoViewer
        photos={castPhotos}
        selectedPhoto={viewerPhoto}
        onClose={() => setViewerPhoto(null)}
        onSelect={setViewerPhoto}
      />

      {/* Persistent Romantic Music Player */}
      <MusicPlayer ref={musicRef} visible={entered} />
    </div>
  );
}
