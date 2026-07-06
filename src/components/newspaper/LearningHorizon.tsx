"use client";

import { motion } from "framer-motion";
import { learningTracks, portfolio } from "@/lib/portfolio-data";
import { fadeUp, staggerContainer, viewportOnce } from "./motion";
import { Compass, Target } from "lucide-react";

export function LearningHorizon() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:py-12">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
      >
        <motion.div
          variants={fadeUp}
          className="flex items-end justify-between flex-wrap gap-2 mb-6 double-rule-bottom pb-2"
        >
          <h3 className="font-headline font-black text-3xl sm:text-5xl tracking-tight">
            On the Horizon
          </h3>
          <span className="font-condensed text-xs tracking-[0.2em] uppercase text-muted-foreground">
            § 04 — Currently Learning
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {learningTracks.map((track) => (
            <motion.div
              key={track.title}
              variants={fadeUp}
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="border-2 border-news-ink bg-card p-6 relative [transform-style:preserve-3d]"
            >
              <div className="absolute top-3 right-3 text-news-red" style={{ transform: "translateZ(40px)" }}>
                <Compass className="w-5 h-5" />
              </div>
              <div className="text-4xl mb-3" style={{ transform: "translateZ(30px)" }}>{track.emoji}</div>
              <h4 className="font-headline font-bold text-xl mb-3 leading-tight" style={{ transform: "translateZ(24px)" }}>
                {track.title}
              </h4>
              <div className="rule-thin pt-3 flex flex-wrap gap-2" style={{ transform: "translateZ(20px)" }}>
                {track.items.map((it) => (
                  <motion.span
                    key={it}
                    whileHover={{ scale: 1.08 }}
                    className="font-condensed text-xs tracking-[0.14em] uppercase border border-border px-2 py-1 bg-background"
                  >
                    {it}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Next targets strip */}
        <motion.div
          variants={fadeUp}
          className="mt-6 border-2 border-dashed border-news-ink p-5 flex flex-col sm:flex-row sm:items-center gap-4 bg-background"
        >
          <div className="flex items-center gap-3 shrink-0">
            <Target className="w-6 h-6 text-news-red" />
            <span className="font-headline font-bold text-lg">
              Next Targets
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {portfolio.nextTargets.map((t) => (
              <span
                key={t}
                className="font-condensed text-sm tracking-[0.16em] uppercase bg-news-ink text-news-paper px-3 py-1"
              >
                {t}
              </span>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
