"use client";

import React, { useEffect, useRef, useState } from "react";
import type { MouseState } from "@/hooks/useMousePosition";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { lerp } from "@/lib/utils";

interface CustomCursorProps {
  mouseRef: React.RefObject<MouseState>;
}

export function CustomCursor({ mouseRef }: CustomCursorProps) {
  const { hasFinePointer, isTouch, isMobile, ready } = useDeviceCapabilities();
  const prefersReducedMotion = useReducedMotion();

  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [cursorMode, setCursorMode] = useState<"default" | "interactive">(
    "default"
  );
  const [visible, setVisible] = useState(false);

  const enabled = ready && hasFinePointer && !isTouch && !isMobile && !prefersReducedMotion;

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove("has-custom-cursor");
      return;
    }

    document.documentElement.classList.add("has-custom-cursor");

    let animId = 0;
    let ringX = window.innerWidth / 2;
    let ringY = window.innerHeight / 2;
    let dotX = ringX;
    let dotY = ringY;

    const handleOver = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const isInteractive = Boolean(
        target.closest("a, button, [role='button'], [data-cursor]")
      );
      setCursorMode(isInteractive ? "interactive" : "default");
    };

    const tick = () => {
      const mouse = mouseRef.current;
      if (mouse && mouse.active) {
        setVisible((prev) => (prev ? prev : true));
        dotX = lerp(dotX, mouse.x, 0.45);
        dotY = lerp(dotY, mouse.y, 0.45);
        ringX = lerp(ringX, mouse.x, 0.16);
        ringY = lerp(ringY, mouse.y, 0.16);

        if (innerRef.current) {
          innerRef.current.style.transform = `translate3d(${dotX}px, ${dotY}px, 0) translate(-50%, -50%)`;
        }
        if (outerRef.current) {
          outerRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
        }
      } else {
        setVisible((prev) => (prev ? false : prev));
      }

      animId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("pointerover", handleOver, { passive: true });
    animId = window.requestAnimationFrame(tick);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.cancelAnimationFrame(animId);
      window.removeEventListener("pointerover", handleOver);
    };
  }, [enabled, mouseRef]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[70] transition-opacity duration-300 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Smooth lagging champagne halo ring */}
      <div
        ref={outerRef}
        className={`fixed top-0 left-0 rounded-full border transition-[width,height,border-color,background-color] duration-300 ease-out ${
          cursorMode === "interactive"
            ? "h-12 w-12 border-[#ead3b1]/80 bg-[#d89aa7]/14 shadow-[0_0_24px_rgba(234,211,177,0.3)]"
            : "h-8 w-8 border-[#ead3b1]/45 bg-transparent"
        }`}
      />

      {/* Crisp luminous center point */}
      <div
        ref={innerRef}
        className={`fixed top-0 left-0 rounded-full bg-[#faf4f0] shadow-[0_0_12px_rgba(247,231,206,0.9)] transition-[width,height] duration-200 ${
          cursorMode === "interactive" ? "h-1.5 w-1.5" : "h-2 w-2"
        }`}
      />
    </div>
  );
}
