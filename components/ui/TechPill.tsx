"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/lib/motion";

export function TechPill({
  label,
  color = "#0A84FF",
}: {
  label: string;
  color?: string;
}) {
  return (
    <motion.span
      variants={fadeUp}
      className="inline-flex items-center rounded-full border px-3 py-1 font-mono text-xs whitespace-nowrap"
      style={{
        borderColor: `${color}40`,
        color: `${color}E6`,
        background: `${color}0D`,
      }}
    >
      {label}
    </motion.span>
  );
}
