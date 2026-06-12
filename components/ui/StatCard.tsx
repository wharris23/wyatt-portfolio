"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  animate,
} from "framer-motion";
import { fadeUp } from "@/lib/motion";

type Stat = {
  value: string;
  label: string;
  numeric?: number;
  decimals?: number;
};

/** Stat card — numeric values count up from 0 when scrolled into view. */
export function StatCard({ stat }: { stat: Stat }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(
    stat.numeric !== undefined ? (0).toFixed(stat.decimals ?? 0) : stat.value
  );

  useEffect(() => {
    if (stat.numeric === undefined) return;
    if (!inView) return;
    if (reduced) {
      setDisplay(stat.value);
      return;
    }
    const controls = animate(0, stat.numeric, {
      duration: 1.2,
      ease: [0.4, 0, 0.2, 1],
      onUpdate: (v) => setDisplay(v.toFixed(stat.decimals ?? 0)),
    });
    return () => controls.stop();
  }, [inView, reduced, stat]);

  return (
    <motion.div
      ref={ref}
      variants={fadeUp}
      className="glass glass-hover flex flex-col items-center justify-center gap-1 px-4 py-5 text-center"
    >
      <span className="text-2xl font-semibold tracking-tight text-accent">
        {display}
      </span>
      <span className="text-xs text-secondary">{stat.label}</span>
    </motion.div>
  );
}
