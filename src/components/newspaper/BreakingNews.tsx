"use client";

import { motion } from "framer-motion";
import { portfolio } from "@/lib/portfolio-data";
import { fadeUp, staggerContainer, viewportOnce } from "./motion";

export function BreakingNews() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:py-12">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
      >
        {/* Section label */}
        <motion.div
          variants={fadeUp}
          className="flex items-center justify-between gap-4 mb-4"
        >
          <span className="font-condensed text-sm tracking-[0.25em] uppercase text-news-red">
            ▌ Front Page Lead
          </span>
          <span className="font-condensed text-xs tracking-[0.2em] uppercase text-muted-foreground hidden sm:inline">
            Filed from {portfolio.location} {portfolio.flag}
          </span>
        </motion.div>

        {/* Kicker */}
        <motion.p
          variants={fadeUp}
          className="font-condensed text-sm sm:text-base md:text-lg tracking-[0.18em] sm:tracking-[0.24em] md:tracking-[0.3em] uppercase text-muted-foreground mb-3 break-words"
        >
          Extra! Extra! — Read All About It
        </motion.p>

        {/* Headline */}
        <motion.h2
          variants={fadeUp}
          className="font-headline font-black leading-[1.04] sm:leading-[0.95] tracking-tight text-foreground mb-5 break-words"
          style={{ fontSize: "clamp(1.9rem, 6.5vw, 5.5rem)" }}
        >
          Local Developer{" "}
          <span className="relative inline-block text-news-red">
            Builds
            <motion.span
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={viewportOnce}
              transition={{ delay: 0.6, duration: 0.7, ease: "easeOut" }}
              className="absolute -bottom-1 left-0 h-[6px] w-full origin-left bg-news-red"
            />
          </span>{" "}
          A Nine-Agent Copilot, Cites Every Verdict
        </motion.h2>

        {/* Byline + deck */}
        <motion.div
          variants={fadeUp}
          className="double-rule-top pt-4 flex flex-wrap items-center gap-x-4 gap-y-1 mb-5 font-condensed text-sm tracking-[0.16em] uppercase text-muted-foreground"
        >
          <span>
            By <span className="text-news-red font-semibold">The Editors</span>
          </span>
          <span className="hidden sm:inline">·</span>
          <span>Software Desk</span>
          <span className="hidden sm:inline">·</span>
          <span>5 min read</span>
          <span className="hidden sm:inline">·</span>
          <span>Open Source Correspondent</span>
        </motion.div>

        <motion.p
          variants={fadeUp}
          className="font-headline italic text-xl sm:text-2xl leading-snug text-foreground/90 max-w-4xl mb-6"
        >
          {portfolio.tagline}
        </motion.p>

        {/* Hero stat band */}
        <motion.div
          variants={fadeUp}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 border-y-2 border-news-ink py-5"
        >
          {[
            { k: "Role", v: "Full-Stack Dev" },
            { k: "Building", v: "ClaimSight" },
            { k: "Open To", v: "FT · Freelance · OSS" },
            { k: "Base", v: `${portfolio.location} ${portfolio.flag}` },
          ].map((s) => (
            <div key={s.k} className="text-center md:text-left">
              <div className="font-condensed text-xs tracking-[0.2em] uppercase text-muted-foreground">
                {s.k}
              </div>
              <div className="font-headline font-bold text-lg sm:text-2xl text-foreground mt-0.5">
                {s.v}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
