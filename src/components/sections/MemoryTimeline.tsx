"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useScroll, useTransform } from "framer-motion";
import { Sparkles } from "lucide-react";
import { siteConfig } from "@/config/site";
import { memories, type MemoryItem } from "@/config/memories";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { EASE_CINEMATIC } from "@/lib/animations";
import { getAspectRatioClass } from "@/lib/utils";

function AnimatedMemoryCard({
  memory,
  index,
  prefersReducedMotion,
}: {
  memory: MemoryItem;
  index: number;
  prefersReducedMotion: boolean;
}) {
  const cardRef = useRef<HTMLElement>(null);
  const isRight = memory.align === "right";

  // Continuous scroll-linked parallax + subtle zoom & tilt (especially fluid on mobile)
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  const photoY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [28, -28]
  );
  const photoScale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    prefersReducedMotion ? [1, 1, 1] : [0.93, 1.03, 0.95]
  );
  const photoRotate = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    prefersReducedMotion
      ? [0, 0, 0]
      : isRight
        ? [2.2, 0, -1.8]
        : [-2.2, 0, 1.8]
  );
  const copyY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [-12, 12]
  );

  return (
    <article
      ref={cardRef}
      data-memory-card
      className="relative pl-10 md:pl-0"
    >
      {/* Glowing timeline star node */}
      <motion.span
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { scale: [1, 1.35, 1], opacity: [0.75, 1, 0.75] }
        }
        transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-8 left-[7px] z-10 flex h-3 w-3 items-center justify-center rounded-full border border-[#ead3b1]/80 bg-[#240c1a] shadow-[0_0_16px_rgba(234,211,177,0.8)] md:left-1/2 md:-translate-x-1/2"
      >
        <span className="h-1 w-1 rounded-full bg-[#f7e7ce]" />
      </motion.span>

      <div
        className={`grid items-center gap-8 md:grid-cols-2 md:gap-16 ${
          isRight ? "md:[&>*:first-child]:order-2" : ""
        }`}
      >
        {/* Scroll-animated Photograph Frame */}
        <motion.div
          style={{ y: photoY, scale: photoScale, rotate: photoRotate }}
          className="relative mx-auto w-full max-w-md"
        >
          <motion.div
            aria-hidden="true"
            style={{ backgroundColor: memory.moodColor }}
            animate={
              prefersReducedMotion
                ? undefined
                : { opacity: [0.42, 0.72, 0.42], scale: [0.96, 1.05, 0.96] }
            }
            transition={{
              duration: 5.5 + index * 0.4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute -inset-4 rounded-3xl blur-2xl"
          />

          <motion.div
            animate={
              prefersReducedMotion ? undefined : { y: [0, -6, 0] }
            }
            whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
            transition={{
              duration: 5.2 + index * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative overflow-hidden rounded-2xl border border-[#ead3b1]/30 bg-[#14050e] p-2.5 shadow-[0_24px_65px_rgba(0,0,0,0.68)]"
          >
            <div
              data-memory-image
              className={`relative w-full overflow-hidden rounded-xl ${getAspectRatioClass(
                memory.aspect
              )}`}
            >
              <Image
                src={memory.image}
                alt={memory.alt}
                fill
                sizes="(max-width: 768px) 88vw, 440px"
                className="object-cover object-[50%_22%]"
              />

              {/* Soft periodic champagne shimmer */}
              {!prefersReducedMotion && (
                <motion.div
                  aria-hidden="true"
                  animate={{ x: ["-140%", "210%"] }}
                  transition={{
                    duration: 3.0,
                    repeat: Infinity,
                    repeatDelay: 5 + index * 0.7,
                    ease: "easeInOut",
                  }}
                  className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-[#faf4f0]/14 to-transparent"
                />
              )}
            </div>
          </motion.div>
        </motion.div>

        {/* Scroll-animated Copy */}
        <motion.div
          style={{ y: copyY }}
          data-memory-copy
          className={`flex flex-col ${
            isRight
              ? "md:items-end md:text-right"
              : "md:items-start md:text-left"
          }`}
        >
          <div className="inline-flex items-center gap-2 text-[11px] tracking-[0.3em] text-[#ead3b1]/85 uppercase">
            <Sparkles className="h-3 w-3 text-[#f3c6cf]" />
            <span>{memory.chapterTag}</span>
            {memory.date && (
              <>
                <span aria-hidden="true" className="text-[#d89aa7]">
                  •
                </span>
                <span>{memory.date}</span>
              </>
            )}
          </div>

          <h3 className="mt-3 font-serif text-3xl font-light text-[#faf4f0] sm:text-4xl">
            {memory.title}
          </h3>

          <motion.div
            initial={prefersReducedMotion ? undefined : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.85, ease: EASE_CINEMATIC }}
            style={{
              transformOrigin: isRight ? "right center" : "left center",
            }}
            className="my-4 h-px w-20 bg-gradient-to-r from-[#ead3b1]/65 via-[#d89aa7]/45 to-transparent"
          />

          <p className="max-w-md font-serif text-xl leading-relaxed font-light italic text-[#faf4f0]/92">
            {memory.caption}
          </p>

          {memory.whisper && (
            <p className="mt-3 font-script text-xl text-[#f3c6cf]/92">
              {memory.whisper}
            </p>
          )}
        </motion.div>
      </div>
    </article>
  );
}

export function MemoryTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-memory-card]");
      cards.forEach((card) => {
        const img = card.querySelector<HTMLElement>("[data-memory-image]");
        const copy = card.querySelector<HTMLElement>("[data-memory-copy]");

        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.09, filter: "blur(8px)", opacity: 0.35 },
            {
              scale: 1,
              filter: "blur(0px)",
              opacity: 1,
              duration: 1.15,
              ease: "power3.out",
              scrollTrigger: {
                trigger: card,
                start: "top 85%",
                end: "top 40%",
                toggleActions: "play none none reverse",
              },
            }
          );
        }

        if (copy) {
          gsap.fromTo(
            copy,
            { y: 28, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.95,
              ease: "power3.out",
              scrollTrigger: {
                trigger: card,
                start: "top 82%",
                toggleActions: "play none none reverse",
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="chapter-memories"
      aria-label="Chapter 4: Moments Held in Soft Focus"
      className="relative overflow-hidden bg-gradient-to-b from-[#0d040a] via-[#180813] to-[#0c0309] px-6 py-24 sm:py-32"
    >
      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Heading */}
        <motion.div
          initial={
            prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, ease: EASE_CINEMATIC }}
          className="mx-auto mb-20 max-w-2xl text-center sm:mb-28"
        >
          <p className="mb-3 text-[11px] font-medium tracking-[0.34em] text-[#ead3b1] uppercase">
            {siteConfig.memoriesSection.chapter}
          </p>
          <h2 className="font-serif text-4xl font-light text-[#faf4f0] sm:text-5xl md:text-6xl">
            {siteConfig.memoriesSection.heading}
          </h2>
          <p className="mt-4 text-sm leading-relaxed font-light text-[#faf4f0]/75 sm:text-base">
            {siteConfig.memoriesSection.subheading}
          </p>
        </motion.div>

        {/* Vertical Timeline Spine */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 bottom-0 left-3 w-px bg-gradient-to-b from-transparent via-[#ead3b1]/35 to-transparent md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-20 sm:space-y-28">
            {memories.map((memory, index) => (
              <AnimatedMemoryCard
                key={memory.id}
                memory={memory}
                index={index}
                prefersReducedMotion={prefersReducedMotion}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
