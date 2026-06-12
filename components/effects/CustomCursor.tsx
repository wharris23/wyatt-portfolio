"use client";

import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";

const CLICKABLE = "a, button, [role='button'], input, textarea, [data-cursor]";

/**
 * Custom cursor: small #0A84FF dot trailing the pointer with slight lag;
 * expands to a ring over clickable elements. Desktop (fine pointer) only.
 */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);
  const reduced = useReducedMotion();

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 500, damping: 38, mass: 0.6 });
  const springY = useSpring(y, { stiffness: 500, damping: 38, mass: 0.6 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)");
    if (!fine.matches || reduced) return;
    setEnabled(true);
    document.documentElement.classList.add("cursor-none");

    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      setHovering(!!(e.target as Element | null)?.closest?.(CLICKABLE));
    };
    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.classList.remove("cursor-none");
    };
  }, [x, y, reduced]);

  if (!enabled) return null;

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-[70] hidden md:block"
      style={{ x: springX, y: springY }}
      aria-hidden
    >
      <motion.div
        className="rounded-full border border-accent bg-accent"
        animate={{
          width: hovering ? 36 : 8,
          height: hovering ? 36 : 8,
          opacity: visible ? 1 : 0,
          backgroundColor: hovering
            ? "rgba(10,132,255,0.08)"
            : "rgba(10,132,255,1)",
        }}
        transition={{ type: "spring", stiffness: 400, damping: 28 }}
        style={{ translateX: "-50%", translateY: "-50%" }}
      />
    </motion.div>
  );
}
