"use client";

import { useEffect, useRef } from "react";

export interface MouseState {
  x: number; // pixel x
  y: number; // pixel y
  nx: number; // normalized -1 to 1
  ny: number; // normalized -1 to 1
  active: boolean;
}

/**
 * Ref-based pointer & touch tracker so 60fps animation loops (Three.js, Canvas
 * particles, custom cursor) read fresh coordinates with zero React re-renders.
 */
export function useMousePosition(enabled = true) {
  const mouseRef = useRef<MouseState>({
    x: 0,
    y: 0,
    nx: 0,
    ny: 0,
    active: false,
  });

  useEffect(() => {
    if (!enabled) return;

    const updateCoords = (clientX: number, clientY: number) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      mouseRef.current.x = clientX;
      mouseRef.current.y = clientY;
      mouseRef.current.nx = (clientX / w) * 2 - 1;
      mouseRef.current.ny = -((clientY / h) * 2 - 1);
      mouseRef.current.active = true;
    };

    const handlePointerMove = (e: PointerEvent) => {
      updateCoords(e.clientX, e.clientY);
    };

    const handleTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (touch) {
        updateCoords(touch.clientX, touch.clientY);
      }
    };

    const handleLeave = () => {
      mouseRef.current.active = false;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("touchstart", handleTouchMove, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("touchstart", handleTouchMove);
      window.removeEventListener("touchmove", handleTouchMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [enabled]);

  return mouseRef;
}
