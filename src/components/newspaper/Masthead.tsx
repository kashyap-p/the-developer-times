"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

type Edition = {
  day: string;
  month: string;
  date: number;
  year: number;
  vol: number;
  no: number;
};

/** Build the edition object for a given date. */
function buildEdition(d: Date): Edition {
  return {
    day: d.toLocaleDateString("en-US", { weekday: "long" }),
    month: d.toLocaleDateString("en-US", { month: "long" }),
    date: d.getDate(),
    year: d.getFullYear(),
    // Stable, paper-like volume/issue numbers.
    vol: 1,
    no: 7,
  };
}

/**
 * Returns a live edition object that updates automatically when the
 * calendar day rolls over (checked every minute), so the masthead
 * always shows the actual current date — even if the page is left
 * open across midnight. Returns `null` until mounted to avoid any
 * server/client hydration mismatch.
 */
function useLiveEdition(): Edition | null {
  const [edition, setEdition] = useState<Edition | null>(null);

  // Live edition — set on mount, then re-checked every minute so the
  // date rolls over automatically if the page is left open past midnight.
  useEffect(() => {
    // Set immediately on mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setEdition(buildEdition(new Date()));

    // Check once a minute whether the day has changed.
    const id = setInterval(() => {
      const next = buildEdition(new Date());
      setEdition((prev) => {
        if (
          prev &&
          prev.date === next.date &&
          prev.month === next.month &&
          prev.year === next.year
        ) {
          return prev; // unchanged — no re-render
        }
        return next; // day rolled over — update
      });
    }, 60_000);

    return () => clearInterval(id);
  }, []);

  return edition;
}

export function Masthead() {
  const e = useLiveEdition();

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
        {/* Date — live, auto-updating. Placeholder until mounted to avoid hydration mismatch. */}
        {e ? (
          <>
            <span className="hidden sm:inline">
              {e.day}, {e.month} {e.date}, {e.year}
            </span>
            <span className="sm:hidden">
              {e.month} {e.date}, {e.year}
            </span>
          </>
        ) : (
          // Reserve space so the layout doesn't jump on hydration.
          <span className="hidden sm:inline" aria-hidden>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
          </span>
        )}
        <span className="text-news-red font-semibold">★ Est. 2024 ★</span>
        <span>
          Vol. {e?.vol ?? 1} · No. {e?.no ?? 7} · Developer Ed.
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
