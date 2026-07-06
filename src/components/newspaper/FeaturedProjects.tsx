"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useMemo, useState } from "react";
import { projects, type Project } from "@/lib/portfolio-data";
import {
  fadeUp,
  scaleIn,
  staggerContainer,
  staggerFast,
  viewportOnce,
} from "./motion";
import {
  ArrowUpRight,
  Star,
  GitBranch,
  ExternalLink,
  Globe,
  Search,
  X,
  FileText,
  Calendar,
} from "lucide-react";
import { ProjectModal } from "./ProjectModal";

/** Collect every unique tag across all projects for the filter chips. */
const ALL_TAGS = ["All", ...Array.from(new Set(projects.flatMap((p) => p.tags)))];

export function FeaturedProjects() {
  const [active, setActive] = useState<string>("All");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Project | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const lead = projects.find((p) => p.id === "claimsight")!;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const tagOk = active === "All" || p.tags.includes(active);
      const qOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.headline.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));
      return tagOk && qOk;
    });
  }, [active, query]);

  function openProject(p: Project) {
    setSelected(p);
    setModalOpen(true);
  }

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

        {/* Lead story (always shown) */}
        <LeadStory project={lead} onOpen={() => openProject(lead)} />

        {/* Filter + search toolbar */}
        <motion.div
          variants={fadeUp}
          className="mt-8 mb-5 flex flex-col gap-3"
        >
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            {/* search */}
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search the archives…"
                aria-label="Search projects"
                className="w-full border-2 border-news-ink bg-background pl-9 pr-9 py-2 font-serif-body text-sm focus:outline-none focus:border-news-red transition-colors"
              />
              {query && (
                <button
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-news-red transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <span className="font-condensed text-xs tracking-[0.18em] uppercase text-muted-foreground">
              {filtered.length} {filtered.length === 1 ? "story" : "stories"} on file
            </span>
          </div>

          {/* tag chips */}
          <div className="flex flex-wrap gap-1.5">
            {ALL_TAGS.map((tag) => {
              const isActive = active === tag;
              return (
                <button
                  key={tag}
                  onClick={() => setActive(tag)}
                  className={`font-condensed text-[0.7rem] tracking-[0.14em] uppercase px-2.5 py-1 border-2 transition-colors ${
                    isActive
                      ? "bg-news-ink text-news-paper border-news-ink"
                      : "bg-background text-foreground/80 border-border hover:border-news-ink"
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Stories grid (filtered, animated) */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered
              .filter((p) => p.id !== lead.id)
              .map((p) => (
                <StoryCard
                  key={p.id}
                  project={p}
                  onOpen={() => openProject(p)}
                />
              ))}
          </AnimatePresence>
        </motion.div>

        {filtered.filter((p) => p.id !== lead.id).length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12 border-2 border-dashed border-border"
          >
            <FileText className="w-10 h-10 mx-auto text-muted-foreground mb-3" />
            <p className="font-headline italic text-xl text-foreground/70">
              No stories match your search.
            </p>
            <button
              onClick={() => {
                setActive("All");
                setQuery("");
              }}
              className="mt-3 font-condensed text-xs tracking-[0.2em] uppercase text-news-red hover:underline"
            >
              Clear filters
            </button>
          </motion.div>
        )}
      </motion.div>

      <ProjectModal
        project={selected}
        open={modalOpen}
        onOpenChange={setModalOpen}
      />
    </section>
  );
}

function LeadStory({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: () => void;
}) {
  return (
    <motion.article
      variants={fadeUp}
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className="grid grid-cols-1 lg:grid-cols-2 border-2 border-news-ink bg-card overflow-hidden group"
    >
      {/* Visual side — click to open modal */}
      <button
        onClick={onOpen}
        aria-label={`Read ${project.name} details`}
        className="relative min-h-[260px] sm:min-h-[340px] flex items-center justify-center p-6 overflow-hidden cursor-pointer"
        style={{ backgroundColor: project.accent }}
      >
        <div className="halftone absolute inset-0 opacity-20" />
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={viewportOnce}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative font-headline font-black text-news-paper text-[7rem] sm:text-[10rem] leading-none transition-transform group-hover:scale-105 duration-500"
        >
          {project.name.charAt(0)}
        </motion.div>
        <span className="absolute top-3 left-3 ink-stamp text-news-paper border-news-paper">
          {project.kicker}
        </span>
        <motion.span
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={viewportOnce}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 bg-news-paper/90 text-news-ink px-2.5 py-1 font-condensed text-[0.65rem] tracking-[0.2em] uppercase"
        >
          <FileText className="w-3 h-3" />
          Click to read
        </motion.span>
        <motion.a
          href={project.live}
          target="_blank"
          rel="noreferrer"
          onClick={(e) => e.stopPropagation()}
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
      </button>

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
          <span className="text-border">|</span>
          <span className="font-condensed text-xs tracking-[0.2em] uppercase text-foreground/70 inline-flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-news-red" />
            Est. {project.year}
          </span>
        </div>
        <button
          onClick={onOpen}
          className="text-left group/title"
        >
          <h4 className="font-headline font-black text-2xl sm:text-4xl leading-[1.05] tracking-tight mb-3 transition-colors group-hover/title:text-news-red">
            {project.headline}
          </h4>
        </button>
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
          <button
            onClick={onOpen}
            className="inline-flex items-center gap-2 self-start font-condensed text-sm tracking-[0.18em] uppercase text-muted-foreground hover:text-news-red transition-colors"
          >
            <FileText className="w-4 h-4" />
            Details
          </button>
        </div>
      </div>
    </motion.article>
  );
}

function StoryCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: () => void;
}) {
  return (
    <motion.article
      layout
      variants={scaleIn}
      initial="hidden"
      animate="show"
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className="border-2 border-news-ink bg-card flex flex-col group relative overflow-hidden"
    >
      {/* top color band — clickable */}
      <button
        onClick={onOpen}
        aria-label={`Read ${project.name} details`}
        className="h-24 sm:h-28 relative flex items-end p-4 overflow-hidden cursor-pointer"
        style={{ backgroundColor: project.accent }}
      >
        <div className="halftone absolute inset-0 opacity-20" />
        <span className="absolute top-2 right-2 font-condensed text-news-paper/80 text-[0.65rem] tracking-[0.2em] uppercase">
          {project.year ?? ""}
        </span>
        <span className="relative font-headline font-black text-news-paper text-4xl leading-none transition-transform group-hover:scale-105 duration-500">
          {project.name}
        </span>
      </button>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center justify-between mb-2 gap-2">
          <span className="font-condensed text-[0.7rem] tracking-[0.22em] uppercase text-news-red">
            {project.kicker}
          </span>
          <span className="font-condensed text-[0.7rem] tracking-[0.18em] uppercase text-muted-foreground inline-flex items-center gap-1 shrink-0">
            <Calendar className="w-3 h-3 text-news-red" />
            Built {project.year}
          </span>
        </div>
        <button onClick={onOpen} className="text-left">
          <h5 className="font-headline font-bold text-xl leading-tight mb-2 group-hover:text-news-red transition-colors">
            {project.headline}
          </h5>
        </button>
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
            className="inline-flex items-center gap-1.5 font-condensed text-xs tracking-[0.16em] uppercase text-news-ink hover:text-news-red transition-colors"
          >
            <GitBranch className="w-3.5 h-3.5" />
            Source
          </a>
          <motion.button
            onClick={onOpen}
            whileHover={{ scale: 1.1 }}
            aria-label={`Read ${project.name} details`}
            className="inline-flex items-center gap-1 font-condensed text-xs tracking-[0.14em] uppercase text-muted-foreground hover:text-news-red transition-colors ml-auto"
          >
            <FileText className="w-3.5 h-3.5" />
            Read
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
