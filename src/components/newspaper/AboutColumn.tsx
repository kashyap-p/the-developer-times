"use client";

import { motion } from "framer-motion";
import { portfolio } from "@/lib/portfolio-data";
import { fadeUp, staggerContainer, viewportOnce } from "./motion";
import { Quote, Github, MapPin, Coffee } from "lucide-react";

export function AboutColumn() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-4 py-8 sm:py-12">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
      >
        {/* section title bar */}
        <motion.div
          variants={fadeUp}
          className="flex items-end justify-between flex-wrap gap-2 mb-6 double-rule-bottom pb-2"
        >
          <h3 className="font-headline font-black text-3xl sm:text-5xl tracking-tight">
            The Profile
          </h3>
          <span className="font-condensed text-xs tracking-[0.2em] uppercase text-muted-foreground">
            § 01 — Who Is This Fellow
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-8 lg:gap-12">
          {/* Article body in columns */}
          <motion.article variants={fadeUp}>
            <p className="font-condensed text-base tracking-[0.2em] uppercase text-news-red mb-3">
              Special to The Developer Times
            </p>
            <h4 className="font-headline font-bold text-2xl sm:text-3xl leading-tight mb-4">
              A Coder Who Treats Each Commit Like a Deadline at Press Time
            </h4>

            <div className="news-columns font-serif-body text-[0.97rem] sm:text-base leading-relaxed text-foreground/90">
              <p className="drop-cap mb-4">{portfolio.bio[0]}</p>
              <p className="mb-4">{portfolio.bio[1]}</p>
              <p className="mb-4">{portfolio.bio[2]}</p>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3 text-sm font-condensed tracking-[0.14em] uppercase text-muted-foreground">
              <span className="text-news-red">▸ Ask me about:</span>
              {portfolio.askMeAbout.map((a) => (
                <span
                  key={a}
                  className="border border-border px-2 py-0.5 bg-card"
                >
                  {a}
                </span>
              ))}
            </div>
          </motion.article>

          {/* Sidebar — pull quote + facts */}
          <motion.aside
            variants={fadeUp}
            className="border-2 border-news-ink p-5 sm:p-6 bg-card relative"
          >
            <div className="absolute -top-3 left-4 bg-background px-2 font-condensed text-xs tracking-[0.25em] uppercase text-news-red">
              Editor&rsquo;s Note
            </div>
            <Quote className="w-8 h-8 text-news-red/30 mb-2" />
            <blockquote className="font-headline italic text-xl sm:text-2xl leading-snug text-foreground">
              &ldquo;{portfolio.tagline}&rdquo;
            </blockquote>
            <div className="mt-4 rule-thin pt-3 space-y-3 font-serif-body text-sm">
              <Fact
                icon={<MapPin className="w-4 h-4" />}
                label="Location"
                value={`${portfolio.location} ${portfolio.flag}`}
              />
              <Fact
                icon={<Coffee className="w-4 h-4" />}
                label="Open To"
                value={portfolio.openTo.join(" · ")}
              />
              <Fact
                icon={<Github className="w-4 h-4" />}
                label="GitHub"
                value={`@${portfolio.handle}`}
                href={portfolio.githubUrl}
              />
            </div>
            <div className="mt-4 halftone h-8 w-full" />
            <p className="mt-3 font-serif-body text-xs italic text-muted-foreground">
              {portfolio.funFact}
            </p>
          </motion.aside>
        </div>
      </motion.div>
    </section>
  );
}

function Fact({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="flex items-start gap-2.5">
      <span className="mt-0.5 text-news-red">{icon}</span>
      <div>
        <div className="font-condensed text-[0.65rem] tracking-[0.2em] uppercase text-muted-foreground">
          {label}
        </div>
        <div className="font-headline font-semibold text-foreground">
          {value}
        </div>
      </div>
    </div>
  );
  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className="block hover:text-news-red transition-colors group"
      >
        {content}
      </a>
    );
  }
  return content;
}
