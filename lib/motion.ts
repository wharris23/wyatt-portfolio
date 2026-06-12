import type { Variants } from "framer-motion";

/** Standard ease from the design spec: cubic-bezier(0.4, 0, 0.2, 1) */
export const EASE = [0.4, 0, 0.2, 1] as const;

export const SPRING = { type: "spring", stiffness: 300, damping: 30 } as const;

/** Entrance: fade + upward drift */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE },
  },
};

/** Container that staggers its children */
export const staggerContainer = (
  staggerChildren = 0.08,
  delayChildren = 0.1
): Variants => ({
  hidden: {},
  visible: {
    transition: { staggerChildren, delayChildren },
  },
});

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.5, ease: EASE } },
};

export const slideFromLeft: Variants = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: EASE } },
};

export const slideFromRight: Variants = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: EASE } },
};

/** Featured cards: slide up with slight scale */
export const scaleUp: Variants = {
  hidden: { opacity: 0, y: 32, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: EASE },
  },
};

/** Interest cards: dealt-in flip */
export const flipIn: Variants = {
  hidden: { opacity: 0, rotateX: -50, y: 24 },
  visible: {
    opacity: 1,
    rotateX: 0,
    y: 0,
    transition: { duration: 0.55, ease: EASE },
  },
};

/** Default viewport config for scroll-triggered entrances */
export const VIEWPORT = { once: true, amount: 0.2 } as const;
