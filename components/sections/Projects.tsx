"use client";

import { motion } from "framer-motion";
import { ExternalLink, Trophy } from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { projects, type Project } from "@/lib/data";
import {
  fadeUp,
  scaleUp,
  staggerContainer,
  VIEWPORT,
} from "@/lib/motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechPill } from "@/components/ui/TechPill";
import { PhotoFrame } from "@/components/ui/PhotoFrame";

function ProjectLinks({ links }: { links: Project["links"] }) {
  if (!links.length) return null;
  return (
    <div className="mt-6 flex flex-wrap gap-3">
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-primary transition-colors duration-300 hover:border-accent hover:text-accent"
        >
          {link.label.toLowerCase().includes("github") ? (
            <GithubIcon className="h-4 w-4" />
          ) : (
            <ExternalLink className="h-4 w-4" strokeWidth={1.5} />
          )}
          {link.label}
        </a>
      ))}
    </div>
  );
}

function FeaturedCard({ project }: { project: Project }) {
  return (
    <motion.div
      variants={scaleUp}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      whileHover={{ y: -6 }}
      className="glass-elevated glass-hover relative overflow-hidden p-7 sm:p-10"
    >
      <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <div>
          {project.award && (
            <span className="shimmer mb-5 inline-flex items-center gap-2 rounded-full border border-orange/40 px-4 py-1.5 font-mono text-xs text-orange">
              <Trophy className="h-3.5 w-3.5" strokeWidth={1.5} />
              {project.award}
            </span>
          )}
          <h3 className="text-2xl font-semibold tracking-tight text-primary sm:text-3xl">
            {project.title}
          </h3>
          {project.subtitle && (
            <p className="mt-2 text-sm text-accent">{project.subtitle}</p>
          )}
          <p className="mt-4 text-sm leading-relaxed text-secondary">
            {project.description}
          </p>
          {project.role && (
            <p className="mt-4 text-sm leading-relaxed text-secondary">
              <span className="font-medium text-primary">My role: </span>
              {project.role}
            </p>
          )}
          <motion.div
            variants={staggerContainer(0.04, 0.3)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            className="mt-6 flex flex-wrap gap-2"
          >
            {project.tech.map((t) => (
              <TechPill key={t} label={t} />
            ))}
          </motion.div>
          <ProjectLinks links={project.links} />
        </div>

        {project.image && (
          <PhotoFrame
            src={project.image.src}
            alt={`${project.title} screenshot`}
            placeholderLabel={project.image.placeholderLabel}
            aspect="aspect-[4/3]"
            sizes="(max-width: 1024px) 100vw, 420px"
          />
        )}
      </div>
    </motion.div>
  );
}

function GridCard({ project }: { project: Project }) {
  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ y: -6 }}
      className="glass glass-hover flex h-full flex-col p-6 sm:p-7"
    >
      {project.badge && (
        <span className="mb-4 w-fit rounded-full border border-line px-3 py-1 font-mono text-xs text-green">
          {project.badge}
        </span>
      )}
      <h3 className="text-xl font-semibold text-primary">{project.title}</h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-secondary">
        {project.description}
      </p>
      <div className="mt-5 flex flex-wrap gap-2">
        {project.tech.map((t) => (
          <TechPill key={t} label={t} />
        ))}
      </div>
      {project.status && (
        <p className="mt-4 font-mono text-xs text-orange">{project.status}</p>
      )}
      <ProjectLinks links={project.links} />
    </motion.div>
  );
}

export function Projects() {
  const featured = projects.find((p) => p.featured);
  const grid = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-28 sm:px-8">
      <SectionHeading label="Selected Work" title="Projects" />

      <div className="mt-16 space-y-8">
        {featured && <FeaturedCard project={featured} />}

        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid gap-8 md:grid-cols-2"
        >
          {grid.map((project) => (
            <GridCard key={project.title} project={project} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
