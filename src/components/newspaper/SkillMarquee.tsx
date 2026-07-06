"use client";

import { motion } from "framer-motion";
import { skills } from "@/lib/portfolio-data";

/** Flatten all skills into one list for the marquee. */
const allSkills = Object.values(skills).flat();
// duplicate to make the loop seamless
const rowA = [...allSkills, ...allSkills];
const rowB = [...allSkills.slice().reverse(), ...allSkills.slice().reverse()];

export function SkillMarquee() {
  return (
    <div className="relative border-y-2 border-news-ink bg-news-ink text-news-paper py-3 overflow-hidden">
      {/* edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-24 bg-gradient-to-r from-news-ink to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-24 bg-gradient-to-l from-news-ink to-transparent z-10" />

      <div className="space-y-2">
        <MarqueeRow items={rowA} duration={42} />
        <MarqueeRow items={rowB} duration={52} reverse />
      </div>
    </div>
  );
}

function MarqueeRow({
  items,
  duration,
  reverse,
}: {
  items: string[];
  duration: number;
  reverse?: boolean;
}) {
  return (
    <div className="flex overflow-hidden whitespace-nowrap will-change-transform">
      <motion.div
        className="flex shrink-0"
        animate={{ x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{
          duration,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {items.map((s, i) => (
          <span
            key={`${s}-${i}`}
            className="inline-flex items-center gap-3 px-5 font-headline italic text-lg sm:text-2xl text-news-paper/90"
          >
            {s}
            <span className="text-news-red text-base">✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
