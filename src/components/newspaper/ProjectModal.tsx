"use client";

import {
  Dialog,
  DialogContent,
  DialogClose,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { motion } from "framer-motion";
import type { Project } from "@/lib/portfolio-data";
import { Globe, GitBranch, X, ExternalLink, Calendar, User } from "lucide-react";

export function ProjectModal({
  project,
  open,
  onOpenChange,
}: {
  project: Project | null;
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="max-w-2xl w-[92vw] max-h-[88vh] overflow-y-auto custom-scroll p-0 gap-0 border-2 border-news-ink bg-card rounded-none data-[state=open]:zoom-in-95 data-[state=open]:duration-300"
        showCloseButton={false}
      >
        {/* a11y: title + description for screen readers */}
        <DialogTitle className="sr-only">
          {project ? project.name : "Project details"}
        </DialogTitle>
        <DialogDescription className="sr-only">
          {project ? project.headline : "Project details and live links."}
        </DialogDescription>
        {project && <ModalBody project={project} />}
      </DialogContent>
    </Dialog>
  );
}

function ModalBody({ project }: { project: Project }) {
  return (
    <>
      {/* Header band */}
      <div
        className="relative p-6 sm:p-8 overflow-hidden"
        style={{ backgroundColor: project.accent }}
      >
        <div className="halftone absolute inset-0 opacity-20" />
        <DialogClose className="absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center bg-news-paper/90 text-news-ink hover:bg-news-paper transition-colors z-10">
          <X className="w-4 h-4" />
        </DialogClose>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="flex items-center gap-2 mb-3">
            <span className="font-condensed text-[0.65rem] tracking-[0.25em] uppercase text-news-paper/80 border border-news-paper/40 px-2 py-0.5">
              {project.kicker}
            </span>
            <span className="font-condensed text-[0.65rem] tracking-[0.2em] uppercase text-news-paper/70">
              {project.category}
            </span>
          </div>
          <div
            className="font-headline font-black text-news-paper leading-none mb-3"
            style={{ fontSize: "clamp(3rem, 10vw, 5rem)" }}
          >
            {project.name.charAt(0)}
          </div>
          <h3 className="font-headline font-black text-news-paper text-xl sm:text-2xl leading-tight max-w-lg">
            {project.headline}
          </h3>
        </motion.div>
      </div>

      {/* Body */}
      <div className="p-6 sm:p-8">
        {/* meta row */}
        <div className="flex flex-wrap gap-x-5 gap-y-2 mb-5 pb-4 double-rule-bottom font-condensed text-xs tracking-[0.16em] uppercase text-muted-foreground">
          {project.year && (
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-news-red" />
              {project.year}
            </span>
          )}
          {project.role && (
            <span className="inline-flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-news-red" />
              {project.role}
            </span>
          )}
        </div>

        {/* description */}
        <p className="font-serif-body text-base leading-relaxed text-foreground/90 mb-6">
          {project.description}
        </p>

        {/* highlights */}
        {project.highlights && project.highlights.length > 0 && (
          <div className="mb-6">
            <h4 className="font-condensed text-sm tracking-[0.2em] uppercase text-news-red mb-3">
              ▌ From the Newsroom
            </h4>
            <ul className="space-y-2.5">
              {project.highlights.map((h, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.08, duration: 0.4 }}
                  className="flex gap-2.5 font-serif-body text-sm leading-relaxed text-foreground/85"
                >
                  <span className="text-news-red font-headline font-black shrink-0">
                    §
                  </span>
                  <span>{h}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        )}

        {/* stack */}
        {project.stack && project.stack.length > 0 && (
          <div className="mb-6">
            <h4 className="font-condensed text-sm tracking-[0.2em] uppercase text-news-red mb-3">
              ▌ On the Press
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <span
                  key={s}
                  className="font-condensed text-xs tracking-[0.12em] uppercase border border-border px-2 py-1 bg-background"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* actions */}
        <div className="flex flex-wrap items-center gap-3 pt-4 rule-thin">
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
            className="inline-flex items-center gap-2 font-condensed text-sm tracking-[0.18em] uppercase text-news-ink hover:text-news-red transition-colors"
          >
            <GitBranch className="w-4 h-4" />
            Source on GitHub
          </a>
        </div>
      </div>
    </>
  );
}
