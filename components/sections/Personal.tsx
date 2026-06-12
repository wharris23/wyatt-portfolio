"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { gallery, interests, life } from "@/lib/data";
import { flipIn, staggerContainer, VIEWPORT } from "@/lib/motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PhotoFrame } from "@/components/ui/PhotoFrame";

function DragGallery() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [dragLimit, setDragLimit] = useState(0);

  // Measure how far the track can be dragged; re-measure on resize.
  useEffect(() => {
    const measure = () => {
      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (!viewport || !track) return;
      setDragLimit(Math.max(0, track.scrollWidth - viewport.offsetWidth));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  return (
    <div ref={viewportRef} className="mt-14 overflow-hidden">
      <motion.div
        ref={trackRef}
        drag="x"
        dragConstraints={{ left: -dragLimit, right: 0 }}
        dragElastic={0.08}
        dragTransition={{ power: 0.25, timeConstant: 200 }}
        className="flex w-max cursor-grab gap-5 active:cursor-grabbing"
        whileTap={{ cursor: "grabbing" }}
      >
        {gallery.map((photo) => (
          <motion.figure
            key={photo.src}
            className="group w-64 shrink-0 sm:w-72"
            whileHover={{ y: -6 }}
            transition={{ duration: 0.3 }}
          >
            <PhotoFrame
              src={photo.src}
              alt={photo.caption}
              placeholderLabel={photo.placeholderLabel}
              aspect="aspect-[3/4]"
              sizes="288px"
            />
            <figcaption className="mt-3 font-mono text-xs text-secondary">
              {photo.caption}
            </figcaption>
          </motion.figure>
        ))}
      </motion.div>
      <p className="mt-5 font-mono text-xs text-secondary">
        ← drag to explore →
      </p>
    </div>
  );
}

export function Personal() {
  return (
    <section id="life" className="mx-auto max-w-6xl px-5 py-28 sm:px-8">
      <SectionHeading label={life.label} title={life.heading} />

      <DragGallery />

      <motion.div
        variants={staggerContainer(0.09)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        style={{ perspective: 900 }}
      >
        {interests.map((interest) => (
          <motion.div
            key={interest.title}
            variants={flipIn}
            whileHover={{ y: -4 }}
            className="glass glass-hover flex items-start gap-4 p-5"
          >
            <span className="text-2xl" aria-hidden>
              {interest.emoji}
            </span>
            <div>
              <h3 className="text-sm font-semibold text-primary">
                {interest.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-secondary">
                {interest.text}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
