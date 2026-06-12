"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { EASE } from "@/lib/motion";

type GlassCardProps = HTMLMotionProps<"div"> & {
  elevated?: boolean;
  /** Enables the hover lift (y: -4/-6 + brighter border + glow). */
  lift?: boolean;
};

export function GlassCard({
  elevated = false,
  lift = false,
  className = "",
  children,
  ...rest
}: GlassCardProps) {
  return (
    <motion.div
      className={`${elevated ? "glass-elevated" : "glass"} ${
        lift ? "glass-hover" : ""
      } ${className}`}
      whileHover={lift ? { y: -4 } : undefined}
      transition={{ duration: 0.3, ease: EASE }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
