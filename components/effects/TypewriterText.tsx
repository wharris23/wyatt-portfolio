"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

const TYPE_MS = 65;
const DELETE_MS = 35;
const HOLD_MS = 2000;
const GAP_MS = 400;

/** Cycles through strings with a typewriter effect and blinking caret. */
export function TypewriterText({
  strings,
  className = "",
}: {
  strings: string[];
  className?: string;
}) {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduced) return;
    const current = strings[index % strings.length];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting) {
      if (text.length < current.length) {
        timeout = setTimeout(
          () => setText(current.slice(0, text.length + 1)),
          TYPE_MS
        );
      } else {
        timeout = setTimeout(() => setDeleting(true), HOLD_MS);
      }
    } else {
      if (text.length > 0) {
        timeout = setTimeout(
          () => setText(current.slice(0, text.length - 1)),
          DELETE_MS
        );
      } else {
        timeout = setTimeout(() => {
          setDeleting(false);
          setIndex((i) => (i + 1) % strings.length);
        }, GAP_MS);
      }
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, index, strings, reduced]);

  // Reduced motion: show the first string statically.
  const shown = reduced ? strings[0] : text;

  return (
    <span className={className}>
      <span className="sr-only">{strings[0]}</span>
      <span aria-hidden>{shown}</span>
      <span className="type-caret" aria-hidden />
    </span>
  );
}
