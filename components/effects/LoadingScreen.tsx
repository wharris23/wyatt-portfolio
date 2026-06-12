"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { EASE } from "@/lib/motion";

/** Brief first-load screen: "WH" monogram in, then fade to reveal site. */
export function LoadingScreen() {
  const [show, setShow] = useState(true);
  const reduced = useReducedMotion();

  useEffect(() => {
    const t = setTimeout(() => setShow(false), reduced ? 300 : 1300);
    return () => clearTimeout(t);
  }, [reduced]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-base"
          exit={{ opacity: 0, transition: { duration: 0.45, ease: EASE } }}
          aria-hidden
        >
          <motion.span
            className="text-4xl font-bold tracking-tight text-accent"
            initial={{ opacity: 0, scale: 0.9, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            WH
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
