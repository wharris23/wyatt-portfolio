"use client";

import { MotionConfig } from "framer-motion";

/**
 * MotionConfig with reducedMotion="user" makes every Framer Motion
 * animation in the tree respect prefers-reduced-motion automatically:
 * transform/layout animations are disabled, opacity transitions remain.
 */
export function Providers({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
