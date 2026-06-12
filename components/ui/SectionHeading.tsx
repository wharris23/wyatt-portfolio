"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer, VIEWPORT } from "@/lib/motion";

export function SectionHeading({
  label,
  title,
  align = "left",
}: {
  label: string;
  title: string;
  align?: "left" | "center";
}) {
  return (
    <motion.div
      variants={staggerContainer()}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      className={align === "center" ? "text-center" : ""}
    >
      <motion.p variants={fadeUp} className="section-label mb-4">
        {label}
      </motion.p>
      <motion.h2 variants={fadeUp} className="section-title max-w-2xl text-balance">
        {title}
      </motion.h2>
    </motion.div>
  );
}
