"use client";

import { motion } from "framer-motion";
import { skills } from "@/lib/portfolio-data";
import {
  fadeUp,
  staggerContainer,
  staggerFast,
  viewportOnce,
} from "./motion";

export function SkillsClassifieds() {
  const entries = Object.entries(skills);
  return (
    <section id="skills" className="mx-auto max-w-7xl px-4 py-8 sm:py-12">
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
            The Classifieds
          </h3>
          <span className="font-condensed text-xs tracking-[0.2em] uppercase text-muted-foreground">
            § 03 — Skills For Hire
          </span>
        </motion.div>

        <motion.p
          variants={fadeUp}
          className="font-headline italic text-lg sm:text-xl text-foreground/80 mb-6 max-w-3xl"
        >
          Five desks, one newsroom. Browse the columns — every byline below is
          open for commission.
        </motion.p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {entries.map(([category, items], idx) => (
            <ClassifiedCard
              key={category}
              category={category}
              items={items}
              index={idx}
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
}

function ClassifiedCard({
  category,
  items,
  index,
}: {
  category: string;
  items: string[];
  index: number;
}) {
  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className="border-2 border-news-ink bg-card p-5 relative group"
    >
      <span className="absolute -top-2.5 left-3 bg-background px-2 font-condensed text-[0.65rem] tracking-[0.25em] uppercase text-news-red">
        Desk No. {String(index + 1).padStart(2, "0")}
      </span>
      <h4 className="font-headline font-bold text-xl mb-3 mt-1 group-hover:text-news-red transition-colors">
        {category}
      </h4>
      <div className="rule-thin pt-3">
        <motion.ul
          variants={staggerFast}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="space-y-1.5"
        >
          {items.map((item, i) => (
            <motion.li
              key={item}
              variants={fadeUp}
              whileHover={{ x: 4 }}
              className="group/item relative flex items-center gap-2 font-serif-body text-sm text-foreground/85 cursor-default"
            >
              <span className="text-news-red font-condensed text-xs">§</span>
              <span className="flex-1 relative">
                {item}
                <span className="absolute -bottom-0.5 left-0 h-[2px] w-0 bg-news-red transition-all duration-300 group-hover/item:w-full" />
              </span>
              <span className="font-condensed text-[0.6rem] tracking-[0.15em] uppercase text-muted-foreground group-hover/item:text-news-red transition-colors">
                open
              </span>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </motion.div>
  );
}
