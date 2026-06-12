"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { personal } from "@/lib/data";
import { fadeUp, staggerContainer } from "@/lib/motion";
import { AnimatedBackground } from "@/components/effects/AnimatedBackground";
import { TypewriterText } from "@/components/effects/TypewriterText";

export function Hero() {
  return (
    <section
      id="home"
      className="noise relative flex min-h-svh items-center justify-center overflow-hidden"
    >
      <AnimatedBackground />

      <motion.div
        variants={staggerContainer(0.14, 0.45)}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-5 text-center"
      >
        <motion.p variants={fadeUp} className="mb-5 font-mono text-sm text-secondary">
          {personal.greeting}
        </motion.p>

        <motion.h1
          variants={fadeUp}
          className="font-bold text-primary"
          style={{
            fontSize: "clamp(56px, 8vw, 96px)",
            letterSpacing: "-0.04em",
            lineHeight: 1.02,
          }}
        >
          {personal.name}
        </motion.h1>

        <motion.div
          variants={fadeUp}
          className="mt-6 h-8 text-xl font-medium text-accent sm:text-2xl"
        >
          <TypewriterText strings={personal.subtitles} />
        </motion.div>

        <motion.p
          variants={fadeUp}
          className="mt-7 max-w-xl text-balance text-[15px] leading-relaxed text-secondary"
        >
          {personal.bio}
        </motion.p>

        <motion.div variants={fadeUp} className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href="#projects"
            className="rounded-full bg-accent px-7 py-3 text-sm font-medium text-white shadow-[0_8px_32px_rgba(10,132,255,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(10,132,255,0.5)]"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="rounded-full border border-line px-7 py-3 text-sm font-medium text-primary transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent"
          >
            Get In Touch
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll hint */}
      <motion.a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-tertiary"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{
          opacity: { delay: 2, duration: 0.8 },
          y: { repeat: Infinity, duration: 2, ease: "easeInOut", delay: 2 },
        }}
      >
        <ArrowDown className="h-5 w-5" strokeWidth={1.5} />
      </motion.a>
    </section>
  );
}
