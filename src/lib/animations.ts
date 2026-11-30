import type { Transition, Variants } from "framer-motion";

export const EASE_CINEMATIC: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const EASE_SILK: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const cinematicTransition: Transition = {
  duration: 0.9,
  ease: EASE_CINEMATIC,
};

export const fadeUpVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 26,
    filter: "blur(6px)",
  },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.95,
      delay,
      ease: EASE_CINEMATIC,
    },
  }),
};

export const softRevealVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.97,
  },
  visible: (delay = 0) => ({
    opacity: 1,
    scale: 1,
    transition: {
      duration: 1.05,
      delay,
      ease: EASE_SILK,
    },
  }),
};

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.1,
    },
  },
};
