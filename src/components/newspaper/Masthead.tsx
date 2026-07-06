"use client";

import { motion } from "framer-motion";

function getEdition() {
  const now = new Date();
  const day = now.toLocaleDateString("en-US", { weekday: "long" });
  const month = now.toLocaleDateString("en-US", { month: "long" });
  const date = now.getDate();
  const year = now.getFullYear();
  // Fake "Vol." and "No." that feel like a real paper
  const vol = 1;
  const no = 7;
  return { day, month, date, year, vol, no };
}

export function Masthead() {
  const e = getEdition();

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="bg-background double-rule-bottom"
    >
      {/* top thin rule line */}
      <div className="rule-thin" />
      {/* top meta row */}
      <div className="mx-auto flex max-w-7xl items-center justify-between flex-wrap gap-x-3 gap-y-0.5 px-3 sm:px-4 py-1.5 text-[0.58rem] sm:text-xs uppercase tracking-[0.14em] sm:tracking-[0.18em] text-muted-foreground font-condensed">
        <span className="hidden sm:inline">
          {e.day}, {e.month} {e.date}, {e.year}
        </span>
        <span className="sm:hidden">
          {e.month} {e.date}, {e.year}
        </span>
        <span className="text-news-red font-semibold">★ Est. 2024 ★</span>
        <span>
          Vol. {e.vol} · No. {e.no} · {portfolioEdition()}
        </span>
      </div>

      {/* nameplate */}
      <div className="relative mx-auto max-w-7xl px-3 sm:px-4 pt-2 pb-3 text-center overflow-hidden">
        <motion.h1
          initial={{ opacity: 0, y: -16, letterSpacing: "0.05em" }}
          animate={{ opacity: 1, y: 0, letterSpacing: "0.02em" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="font-headline font-black leading-[1.05] sm:leading-[0.92] tracking-tight text-foreground break-words"
          style={{
            fontSize: "clamp(2rem, 8.5vw, 7rem)",
          }}
        >
          The Developer Times
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-2 sm:mt-1 font-condensed tracking-[0.18em] sm:tracking-[0.24em] md:tracking-[0.32em] text-[0.55rem] sm:text-[0.65rem] md:text-xs uppercase text-muted-foreground break-words"
        >
          A Newspaper of Code, Craft &amp; Curiosity
        </motion.p>
      </div>

      {/* bottom meta strip */}
      <div className="mx-auto max-w-7xl px-4 pb-1.5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[0.6rem] sm:text-[0.65rem] uppercase tracking-[0.16em] text-muted-foreground font-condensed double-rule">
        <span className="text-news-red">● Live Edition</span>
        <span>Price: One Coffee ☕</span>
        <span className="hidden md:inline">Weather: Cloudy, chance of Bugs</span>
        <span className="hidden md:inline">Index: Code 101 · Coffee 99</span>
      </div>
    </motion.header>
  );
}

function portfolioEdition() {
  return "Developer Ed.";
}
