"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useCallback, useEffect, useState } from "react";

/**
 * A cinematic ~3 second newspaper-style logo intro that plays on
 * every page load (every refresh / navigation back). Shows a full-
 * screen overlay with the masthead dropping in, an ink-stamp, and a
 * curtain reveal. Skippable via click / Esc / tap.
 *
 * Plays every load — no sessionStorage gate. (SSR-safe: starts
 * hidden, then shows on mount to avoid hydration mismatch.)
 */
const DURATION = 3200; // ms before auto-dismiss

export function CinematicIntro() {
  // Start false on server + first client render (hydration-safe), then
  // flip to true on mount so the intro plays every load.
  const [show, setShow] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setShow(true);
  }, []);

  const dismiss = useCallback(() => {
    setShow(false);
  }, []);

  useEffect(() => {
    if (!show) return;
    // lock scroll during intro
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => dismiss(), DURATION);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = prev;
    };
  }, [show, dismiss]);

  // Allow skip on click / Esc
  useEffect(() => {
    if (!show) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [show, dismiss]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-news-ink text-news-paper cursor-pointer"
          onClick={dismiss}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          aria-label="Intro animation — click to skip"
          role="button"
        >
          {/* Halftone texture */}
          <div className="halftone absolute inset-0 opacity-10" />

          {/* Top curtain (falls down) */}
          <motion.div
            className="absolute top-0 left-0 right-0 h-1/2 bg-news-paper origin-top"
            initial={{ scaleY: 1 }}
            animate={{ scaleY: 0 }}
            transition={{ delay: 0.15, duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          />
          {/* Bottom curtain (rises up) */}
          <motion.div
            className="absolute bottom-0 left-0 right-0 h-1/2 bg-news-paper origin-bottom"
            initial={{ scaleY: 1 }}
            animate={{ scaleY: 0 }}
            transition={{ delay: 0.15, duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          />

          {/* Center content */}
          <div className="relative z-10 text-center px-6">
            {/* Stamp spins in */}
            <motion.div
              initial={{ scale: 0, rotate: -45, opacity: 0 }}
              animate={{ scale: 1, rotate: -8, opacity: 1 }}
              transition={{ delay: 0.5, type: "spring", stiffness: 200, damping: 12 }}
              className="inline-block mb-5"
            >
              <span
                className="inline-block border-2 border-news-red text-news-red px-3 py-1 font-condensed text-sm tracking-[0.3em] uppercase"
                style={{ fontFamily: "var(--font-bebas)" }}
              >
                ★ Est. 2024 ★
              </span>
            </motion.div>

            {/* "The Developer Times" — letter-by-letter rise */}
            <motion.h1
              className="font-headline font-black leading-[0.9] tracking-tight"
              style={{
                fontFamily: "var(--font-playfair)",
                fontSize: "clamp(2.2rem, 9vw, 6rem)",
              }}
              initial="hidden"
              animate="show"
              transition={{ staggerChildren: 0.05, delayChildren: 0.7 }}
            >
              {"The Developer Times".split(" ").map((word, wi) => (
                <span key={wi} className="inline-block overflow-hidden mr-[0.25em]">
                  <motion.span
                    className="inline-block"
                    initial={{ y: "110%" }}
                    animate={{ y: "0%" }}
                    transition={{
                      delay: 0.7 + wi * 0.18,
                      duration: 0.6,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </motion.h1>

            {/* Subtitle fades in */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.6, duration: 0.6 }}
              className="mt-3 font-condensed tracking-[0.3em] sm:tracking-[0.4em] text-[0.55rem] sm:text-xs uppercase text-news-paper/60"
              style={{ fontFamily: "var(--font-bebas)" }}
            >
              A Newspaper of Code, Craft &amp; Curiosity
            </motion.p>

            {/* Red rule sweeps across */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1.9, duration: 0.7, ease: "easeOut" }}
              className="mx-auto mt-6 h-[3px] w-40 sm:w-64 bg-news-red origin-center"
            />

            {/* "Loading the press…" progress hint */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.2, duration: 0.4 }}
              className="mt-6 font-condensed text-[0.6rem] tracking-[0.3em] uppercase text-news-paper/40"
              style={{ fontFamily: "var(--font-bebas)" }}
            >
              Loading the press…
            </motion.div>
          </div>

          {/* Skip hint */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.5 }}
            className="absolute bottom-6 left-1/2 -translate-x-1/2 font-condensed text-[0.6rem] tracking-[0.25em] uppercase text-news-paper/40"
            style={{ fontFamily: "var(--font-bebas)" }}
          >
            Click or press Esc to skip
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
