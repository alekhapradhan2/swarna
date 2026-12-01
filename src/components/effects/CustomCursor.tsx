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

  const enabled =
    ready && hasFinePointer && !isTouch && !isMobile && !prefersReducedMotion;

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
        dotX = lerp(dotX, mouse.x, 0.52);
        dotY = lerp(dotY, mouse.y, 0.52);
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
      {/* Smooth lagging golden-rose aura ring */}
      <div
        ref={outerRef}
        className={`fixed top-0 left-0 rounded-full border transition-[width,height,border-color,background-color] duration-300 ease-out ${
          cursorMode === "interactive"
            ? "h-14 w-14 border-[#ead3b1]/80 bg-[#d89aa7]/16 shadow-[0_0_26px_rgba(234,211,177,0.38)]"
            : "h-11 w-11 border-[#ead3b1]/35 bg-transparent"
        }`}
      />

      {/* Decorative Lakshmi Footprints cursor */}
      <div
        ref={innerRef}
        className={`fixed top-0 left-0 transition-[width,height,transform] duration-200 ${
          cursorMode === "interactive" ? "h-10 w-10" : "h-8 w-8"
        }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/lakshmi-cursor.png"
          alt=""
          draggable={false}
          className="h-full w-full object-contain drop-shadow-[0_0_10px_rgba(234,211,177,0.75)]"
        />
      </div>
    </div>
  );
}
