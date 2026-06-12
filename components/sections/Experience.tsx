"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { experience, type TimelineEntry } from "@/lib/data";
import {
  slideFromLeft,
  slideFromRight,
  staggerContainer,
  VIEWPORT,
} from "@/lib/motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechPill } from "@/components/ui/TechPill";

function TimelineCard({
  entry,
  side,
}: {
  entry: TimelineEntry;
  side: "left" | "right";
}) {
  return (
    <motion.div
      variants={side === "left" ? slideFromLeft : slideFromRight}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      className="glass glass-hover relative p-6"
    >
      <p className="font-mono text-xs text-secondary">{entry.period}</p>
      <h3 className="mt-2 text-xl font-semibold text-primary">{entry.org}</h3>
      <p className="mt-0.5 text-sm font-medium" style={{ color: entry.color }}>
        {entry.role}
      </p>

      {/* Role progression arc (e.g. ETPi Psi officer path) */}
      {entry.progression && (
        <div className="mt-4 flex flex-wrap items-center gap-x-1 gap-y-1.5">
          {entry.progression.map((role, i) => (
            <span key={role} className="flex items-center gap-1">
              <span
                className={`font-mono text-xs ${
                  i === entry.progression!.length - 1
                    ? "font-semibold"
                    : "text-secondary"
                }`}
                style={
                  i === entry.progression!.length - 1
                    ? { color: entry.color }
                    : undefined
                }
              >
                {role}
              </span>
              {i < entry.progression!.length - 1 && (
                <ChevronRight
                  className="h-3 w-3 text-tertiary"
                  strokeWidth={1.5}
                  aria-hidden
                />
              )}
            </span>
          ))}
        </div>
      )}

      <ul className="mt-4 space-y-2 text-sm leading-relaxed text-secondary">
        {entry.bullets.map((bullet, i) => (
          <li key={i} className="flex gap-2.5">
            <span
              className="mt-2 h-1 w-1 shrink-0 rounded-full"
              style={{ background: entry.color }}
              aria-hidden
            />
            {bullet}
          </li>
        ))}
      </ul>

      <motion.div
        variants={staggerContainer(0.05, 0.25)}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
        className="mt-5 flex flex-wrap gap-2"
      >
        {entry.tags.map((tag) => (
          <TechPill key={tag} label={tag} color={entry.color} />
        ))}
      </motion.div>
    </motion.div>
  );
}

export function Experience() {
  const lineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: lineRef,
    offset: ["start 0.75", "end 0.6"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="experience" className="mx-auto max-w-6xl px-5 py-28 sm:px-8">
      <SectionHeading
        label="Where I've Been"
        title="Experience & Education"
      />

      <div ref={lineRef} className="relative mt-16">
        {/* Central line: static track + scroll-linked accent draw */}
        <div
          className="absolute bottom-0 left-4 top-0 w-px bg-line md:left-1/2 md:-translate-x-1/2"
          aria-hidden
        />
        <motion.div
          className="absolute bottom-0 left-4 top-0 w-px origin-top bg-accent/60 md:left-1/2 md:-translate-x-1/2"
          style={{ scaleY }}
          aria-hidden
        />

        <div className="space-y-12">
          {experience.map((entry, i) => {
            const side = i % 2 === 0 ? "left" : "right";
            return (
              <div
                key={entry.org + entry.period}
                className="relative grid gap-6 md:grid-cols-2 md:gap-16"
              >
                {/* Dot on the line — pulses once when it appears */}
                <motion.span
                  initial={{ scale: 0 }}
                  whileInView={{ scale: [0, 1.6, 1] }}
                  viewport={{ once: true, amount: 1 }}
                  transition={{ duration: 0.5, times: [0, 0.6, 1] }}
                  className="absolute left-4 top-8 z-10 h-3 w-3 -translate-x-1/2 rounded-full md:left-1/2"
                  style={{
                    background: entry.color,
                    boxShadow: `0 0 12px ${entry.color}80`,
                  }}
                  aria-hidden
                />
                <div
                  className={`pl-10 md:pl-0 ${
                    side === "left"
                      ? "md:pr-8"
                      : "md:col-start-2 md:pl-8"
                  }`}
                >
                  <TimelineCard entry={entry} side={side} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
