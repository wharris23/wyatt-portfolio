"use client";

import { motion } from "framer-motion";
import { about, aboutPhoto, skills, stats } from "@/lib/data";
import {
  fadeUp,
  slideFromLeft,
  slideFromRight,
  staggerContainer,
  VIEWPORT,
} from "@/lib/motion";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { StatCard } from "@/components/ui/StatCard";
import { TechPill } from "@/components/ui/TechPill";

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-28 sm:px-8">
      <div className="grid items-start gap-14 lg:grid-cols-2">
        {/* Left — bio */}
        <motion.div
          variants={slideFromLeft}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
        >
          <p className="section-label mb-4">{about.label}</p>
          <h2 className="section-title mb-8 text-balance">{about.heading}</h2>
          <div className="space-y-5 text-[15px] leading-relaxed text-secondary">
            {about.paragraphs.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </motion.div>

        {/* Right — photo + stats */}
        <motion.div
          variants={slideFromRight}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="flex flex-col gap-6"
        >
          <PhotoFrame
            src={aboutPhoto.src}
            alt={aboutPhoto.alt}
            placeholderLabel={aboutPhoto.placeholderLabel}
            aspect="aspect-[4/5]"
            className="mx-auto w-full max-w-sm"
            sizes="(max-width: 1024px) 100vw, 400px"
          />
          <motion.div
            variants={staggerContainer()}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            className="mx-auto grid w-full max-w-sm grid-cols-2 gap-3"
          >
            {stats.map((stat) => (
              <StatCard key={stat.label} stat={stat} />
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Skills */}
      <div className="mt-20 space-y-8">
        {skills.map((category) => (
          <motion.div
            key={category.name}
            variants={staggerContainer(0.04)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.h3
              variants={fadeUp}
              className="section-label mb-4"
              style={{ color: category.color }}
            >
              {category.name}
            </motion.h3>
            <div className="flex flex-wrap gap-2.5">
              {category.skills.map((skill) => (
                <TechPill key={skill} label={skill} color={category.color} />
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
