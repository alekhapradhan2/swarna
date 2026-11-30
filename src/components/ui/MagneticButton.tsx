"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  ariaLabel?: string;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
}

export function MagneticButton({
  children,
  onClick,
  className,
  ariaLabel,
  disabled = false,
  type = "button",
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const { isTouch, hasFinePointer } = useDeviceCapabilities();
  const prefersReducedMotion = useReducedMotion();

  const allowMagnetic = hasFinePointer && !isTouch && !prefersReducedMotion && !disabled;

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!allowMagnetic || !buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const deltaX = (e.clientX - centerX) * 0.24;
    const deltaY = (e.clientY - centerY) * 0.24;
    setOffset({ x: deltaX, y: deltaY });
  };

  const handlePointerLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  return (
    <motion.button
      ref={buttonRef}
      type={type}
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={onClick}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      data-cursor="magnetic"
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: "spring", stiffness: 260, damping: 20, mass: 0.5 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
      className={cn(
        "group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full border border-[#ead3b1]/35 bg-[#240c1a]/75 px-8 py-3.5 text-xs font-medium tracking-[0.26em] text-[#faf4f0] uppercase backdrop-blur-md transition-colors duration-500 hover:border-[#ead3b1]/75 hover:bg-[#341125]/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ead3b1] disabled:pointer-events-none disabled:opacity-50",
        className
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#ead3b1]/20 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-full"
      />
      <span className="relative z-10 flex items-center gap-3">{children}</span>
    </motion.button>
  );
}
