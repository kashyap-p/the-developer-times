"use client";

import { motion } from "framer-motion";
import { projects, type Project } from "@/lib/portfolio-data";
import {
  fadeUp,
  scaleIn,
  staggerContainer,
  staggerFast,
  viewportOnce,
} from "./motion";
import { ArrowUpRight, Star, GitBranch, ExternalLink, Globe } from "lucide-react";

export function FeaturedProjects() {
  const lead = projects.find((p) => p.id === "claimsight")!;
  const rest = projects.filter((p) => p.id !== lead.id);

  return (
    <section id="projects" className="mx-auto max-w-7xl px-4 py-8 sm:py-12">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
      >
        {/* section title */}
        <motion.div
          variants={fadeUp}
          className="flex items-end justify-between flex-wrap gap-2 mb-6 double-rule-bottom pb-2"
        >
          <h3 className="font-headline font-black text-3xl sm:text-5xl tracking-tight">
            The Builds
          </h3>
          <span className="font-condensed text-xs tracking-[0.2em] uppercase text-muted-foreground">
            § 02 — Front Page Stories
          </span>
        </motion.div>

        {/* Lead story */}
        <LeadStory project={lead} />

        {/* Secondary stories grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {rest.map((p, i) => (
            <StoryCard key={p.id} project={p} index={i} />
          ))}
        </div>
      </motion.div>
    </section>
  );
}

function LeadStory({ project }: { project: Project }) {
  return (
    <motion.article
      variants={fadeUp}
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className="grid grid-cols-1 lg:grid-cols-2 border-2 border-news-ink bg-card overflow-hidden group"
    >
      {/* Visual side */}
      <div
        className="relative min-h-[260px] sm:min-h-[340px] flex items-center justify-center p-6 overflow-hidden"
        style={{ backgroundColor: project.accent }}
      >
        <div className="halftone absolute inset-0 opacity-20" />
        {/* Faux "photo" — big monogram */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={viewportOnce}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative font-headline font-black text-news-paper text-[7rem] sm:text-[10rem] leading-none"
        >
          {project.name.charAt(0)}
        </motion.div>
        <span className="absolute top-3 left-3 ink-stamp text-news-paper border-news-paper">
          {project.kicker}
        </span>
        <motion.a
          href={project.live}
          target="_blank"
          rel="noreferrer"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={viewportOnce}
          transition={{ delay: 0.3, duration: 0.5 }}
          whileHover={{ scale: 1.06 }}
          className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 bg-news-paper text-news-ink px-2.5 py-1 font-condensed text-[0.65rem] tracking-[0.2em] uppercase"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-news-red opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-news-red" />
          </span>
          Live
          <ExternalLink className="w-3 h-3" />
        </motion.a>
      </div>

      {/* Text side */}
      <div className="p-6 sm:p-8 flex flex-col justify-center">
        <div className="flex items-center gap-2 mb-3">
          <span className="font-condensed text-xs tracking-[0.25em] uppercase text-news-red">
            {project.category}
          </span>
          <span className="text-border">|</span>
          <span className="font-condensed text-xs tracking-[0.2em] uppercase text-muted-foreground">
            Featured Build
          </span>
        </div>
        <h4 className="font-headline font-black text-2xl sm:text-4xl leading-[1.05] tracking-tight mb-3">
          {project.headline}
        </h4>
        <p className="font-serif-body text-base leading-relaxed text-foreground/85 mb-5">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2 mb-5">
          {project.tags.map((t) => (
            <span
              key={t}
              className="font-condensed text-xs tracking-[0.12em] uppercase border border-border px-2 py-1 bg-background"
            >
              {t}
            </span>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <motion.a
            href={project.live}
            target="_blank"
            rel="noreferrer"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 bg-news-red text-news-paper px-4 py-2.5 font-condensed text-sm tracking-[0.18em] uppercase hover:bg-news-ink transition-colors"
          >
            <Globe className="w-4 h-4" />
            Read it Live
            <ExternalLink className="w-3.5 h-3.5" />
          </motion.a>
          <a
            href={project.repo}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 self-start font-condensed text-sm tracking-[0.18em] uppercase text-news-ink hover:text-news-red transition-colors group/link"
          >
            <GitBranch className="w-4 h-4" />
            Source
            <ArrowUpRight className="w-4 h-4 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
          </a>
        </div>
      </div>
    </motion.article>
  );
}

function StoryCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.article
      variants={scaleIn}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className="border-2 border-news-ink bg-card flex flex-col group relative overflow-hidden"
    >
      {/* top color band */}
      <div
        className="h-24 sm:h-28 relative flex items-end p-4 overflow-hidden"
        style={{ backgroundColor: project.accent }}
      >
        <div className="halftone absolute inset-0 opacity-20" />
        <span className="absolute top-2 right-2 font-condensed text-news-paper/80 text-[0.65rem] tracking-[0.2em] uppercase">
          No. {String(index + 2).padStart(2, "0")}
        </span>
        <span className="relative font-headline font-black text-news-paper text-4xl leading-none">
          {project.name}
        </span>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center justify-between mb-2">
          <span className="font-condensed text-[0.7rem] tracking-[0.22em] uppercase text-news-red">
            {project.kicker}
          </span>
          <span className="font-condensed text-[0.7rem] tracking-[0.18em] uppercase text-muted-foreground">
            {project.category}
          </span>
        </div>
        <h5 className="font-headline font-bold text-xl leading-tight mb-2 group-hover:text-news-red transition-colors">
          {project.headline}
        </h5>
        <p className="font-serif-body text-sm leading-relaxed text-foreground/80 mb-4 flex-1">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tags.slice(0, 4).map((t) => (
            <span
              key={t}
              className="font-condensed text-[0.65rem] tracking-[0.1em] uppercase border border-border px-1.5 py-0.5"
            >
              {t}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-2 pt-3 rule-thin">
          <motion.a
            href={project.live}
            target="_blank"
            rel="noreferrer"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-1.5 bg-news-red text-news-paper px-3 py-2 font-condensed text-[0.7rem] tracking-[0.16em] uppercase hover:bg-news-ink transition-colors"
          >
            <Globe className="w-3.5 h-3.5" />
            Live
            <ExternalLink className="w-3 h-3" />
          </motion.a>
          <a
            href={project.repo}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-condensed text-xs tracking-[0.16em] uppercase text-news-ink hover:text-news-red transition-colors ml-auto"
          >
            <GitBranch className="w-3.5 h-3.5" />
            Source
          </a>
          <motion.span
            whileHover={{ scale: 1.2 }}
            className="inline-flex items-center gap-1 font-condensed text-xs tracking-[0.14em] uppercase text-muted-foreground"
          >
            <Star className="w-3.5 h-3.5" />
          </motion.span>
        </div>
      </div>
    </motion.article>
  );
}
