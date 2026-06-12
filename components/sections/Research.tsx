"use client";

import { motion } from "framer-motion";
import { FileText, ExternalLink } from "lucide-react";
import { research } from "@/lib/data";
import { fadeUp, staggerContainer, VIEWPORT } from "@/lib/motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechPill } from "@/components/ui/TechPill";

export function Research() {
  return (
    <section id="research" className="mx-auto max-w-4xl px-5 py-28 sm:px-8">
      <SectionHeading label="Publications" title="Research" />

      <div className="mt-16 space-y-8">
        {research.map((entry) => (
          <motion.article
            key={entry.title}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            className="glass glass-hover p-7 sm:p-9"
          >
            <motion.span
              animate={{ opacity: [1, 0.6, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="inline-block rounded-full border px-3.5 py-1 font-mono text-xs"
              style={{
                color: entry.badgeColor,
                borderColor: `${entry.badgeColor}40`,
                background: `${entry.badgeColor}0D`,
              }}
            >
              {entry.badge}
            </motion.span>

            <h3 className="mt-5 text-xl font-semibold leading-snug text-primary sm:text-2xl">
              &ldquo;{entry.title}&rdquo;
            </h3>

            {entry.authors && (
              <p className="mt-3 text-sm text-secondary">{entry.authors}</p>
            )}
            {entry.affiliation && (
              <p className="mt-0.5 font-mono text-xs text-secondary">
                {entry.affiliation}
              </p>
            )}

            <p className="mt-4 text-sm leading-relaxed text-secondary">
              {entry.abstract}
            </p>

            {entry.role && (
              <p className="mt-3 text-sm leading-relaxed text-secondary">
                <span className="font-medium text-primary">Role: </span>
                {entry.role}
              </p>
            )}
            {entry.venue && (
              <p className="mt-2 font-mono text-xs text-secondary">
                Target venue: {entry.venue}
              </p>
            )}

            {entry.metrics && (
              <motion.div
                variants={staggerContainer(0.08, 0.2)}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT}
                className="mt-5 flex flex-wrap gap-2.5"
              >
                {entry.metrics.map((metric) => (
                  <motion.span
                    key={metric}
                    variants={fadeUp}
                    className="rounded-lg border border-line bg-white/[0.03] px-3.5 py-1.5 font-mono text-xs text-primary"
                  >
                    {metric}
                  </motion.span>
                ))}
              </motion.div>
            )}

            <div className="mt-5 flex flex-wrap gap-2">
              {entry.tools.map((tool) => (
                <TechPill key={tool} label={tool} color="#86868B" />
              ))}
            </div>

            {entry.links.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-3">
                {entry.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-accent/50 px-4 py-2 text-sm text-accent transition-colors duration-300 hover:bg-accent hover:text-white"
                  >
                    {link.href.endsWith(".pdf") ? (
                      <FileText className="h-4 w-4" strokeWidth={1.5} />
                    ) : (
                      <ExternalLink className="h-4 w-4" strokeWidth={1.5} />
                    )}
                    {link.label}
                  </a>
                ))}
              </div>
            )}
          </motion.article>
        ))}
      </div>
    </section>
  );
}
