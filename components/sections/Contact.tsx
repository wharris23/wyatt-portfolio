"use client";

import { motion } from "framer-motion";
import { Mail, FileDown } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { contact, personal } from "@/lib/data";
import { fadeUp, staggerContainer, VIEWPORT } from "@/lib/motion";

const options = [
  {
    icon: <Mail className="h-4 w-4 text-accent" strokeWidth={1.5} />,
    label: personal.email,
    href: `mailto:${personal.email}`,
  },
  {
    icon: <LinkedinIcon className="h-4 w-4 text-accent" />,
    label: personal.linkedin.replace("https://", ""),
    href: personal.linkedin,
  },
  {
    icon: <GithubIcon className="h-4 w-4 text-accent" />,
    label: personal.github.replace("https://", ""),
    href: personal.github,
  },
  {
    icon: <FileDown className="h-4 w-4 text-accent" strokeWidth={1.5} />,
    label: "Resume (PDF)",
    href: personal.resumeUrl,
    download: "Wyatt-Harris-Resume.pdf",
  },
];

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-4xl px-5 py-28 sm:px-8">
      <motion.div
        variants={staggerContainer(0.1)}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
        className="glass-elevated flex flex-col items-center px-6 py-14 text-center sm:px-12 sm:py-16"
      >
        <motion.p variants={fadeUp} className="section-label mb-4">
          {contact.label}
        </motion.p>
        <motion.h2 variants={fadeUp} className="section-title max-w-xl text-balance">
          {contact.heading}
        </motion.h2>
        <motion.p
          variants={fadeUp}
          className="mt-6 max-w-xl text-balance text-[15px] leading-relaxed text-secondary"
        >
          {contact.subtext}
        </motion.p>

        <motion.div
          variants={staggerContainer(0.08, 0.2)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          {options.map((option) => (
            <motion.a
              key={option.label}
              variants={fadeUp}
              whileHover={{ y: -4 }}
              href={option.href}
              {...(option.download
                ? { download: option.download }
                : option.href.startsWith("http")
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="glass glass-hover inline-flex items-center gap-2.5 px-5 py-3 text-sm text-primary transition-colors duration-300 hover:text-accent"
            >
              {option.icon}
              {option.label}
            </motion.a>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
