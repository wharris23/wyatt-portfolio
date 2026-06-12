"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Slow-drifting gradient blobs (#0A84FF @8%, #30D158 @4%) over the dark
 * base, with a 2% noise overlay (via the .noise utility on the parent).
 */
export function AnimatedBackground() {
  const reduced = useReducedMotion();

  const drift = (xs: number[], ys: number[], duration: number) =>
    reduced
      ? undefined
      : {
          x: xs,
          y: ys,
          transition: {
            duration,
            repeat: Infinity,
            repeatType: "mirror" as const,
            ease: "easeInOut" as const,
          },
        };

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden>
      <motion.div
        className="absolute -top-32 -left-32 h-[36rem] w-[36rem] rounded-full blur-3xl"
        style={{ background: "rgba(10,132,255,0.08)" }}
        animate={drift([0, 90, -40], [0, 60, 110], 26)}
      />
      <motion.div
        className="absolute top-1/3 -right-40 h-[32rem] w-[32rem] rounded-full blur-3xl"
        style={{ background: "rgba(48,209,88,0.04)" }}
        animate={drift([0, -80, 30], [0, -70, 40], 32)}
      />
      <motion.div
        className="absolute -bottom-48 left-1/4 h-[30rem] w-[30rem] rounded-full blur-3xl"
        style={{ background: "rgba(10,132,255,0.06)" }}
        animate={drift([0, 70, -60], [0, -50, 20], 38)}
      />
    </div>
  );
}
