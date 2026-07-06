"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { portfolio, skills } from "@/lib/portfolio-data";
import { fadeUp, staggerContainer, viewportOnce } from "./motion";

const totalSkills = Object.values(skills).flat().length;

const skillsJson = {
  frontend: ["React", "Next.js", "TypeScript", "Tailwind", "Three.js"],
  backend: ["Node.js", "Express", "GraphQL", "Python", "Flask"],
  databases: ["MongoDB", "PostgreSQL", "Redis", "Prisma"],
  ai_agents: ["LangGraph", "LangChain", "RAG", "Multimodal AI"],
  devops: ["Docker", "AWS", "Vercel", "Linux", "CI/CD"],
};

const gitLog = [
  "a1b2c3d feat: photowala — cloudinary CDN + lazy-load gallery",
  "d4e5f6a feat: claimsight — 9-agent adjudication pipeline",
  "g7h8i9b feat: wanderlust — category filters & maps",
  "k0l1m2n chore: weather-tracker — particle effects polish",
];

export function StatsTerminal() {
  const [typed, setTyped] = useState("");
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });

  const lines = [
    `~ /kashyap-p — zsh`,
    `$ whoami`,
    `kashyap-p · full-stack developer · open-source contributor · AI builder`,
    `$ cat skills.json`,
    JSON.stringify(skillsJson, null, 2),
    `$ git log --oneline -5`,
    ...gitLog,
    `$ echo "${portfolio.tagline}"`,
    `$ exit`,
  ];
  const fullText = lines.join("\n");

  // Typewriter effect — runs only once when the section enters view.
  useEffect(() => {
    if (!inView) return;
    let i = 0;
    const id = setInterval(() => {
      i += 3;
      setTyped(fullText.slice(0, i));
      if (i >= fullText.length) clearInterval(id);
    }, 18);
    return () => clearInterval(id);
  }, [fullText, inView]);

  return (
    <section ref={sectionRef} className="mx-auto max-w-7xl px-4 py-8 sm:py-12">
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
            Quick Stats
          </h3>
          <span className="font-condensed text-xs tracking-[0.2em] uppercase text-muted-foreground">
            § 05 — The Wire
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.3fr] gap-6">
          {/* Stat cards */}
          <motion.div variants={fadeUp} className="grid grid-cols-2 gap-4">
            <StatCard value="9" label="Agents in ClaimSight" sub="copilot pipeline" />
            <StatCard
              value={`${totalSkills}+`}
              label="Tools in the toolbox"
              sub="across 5 desks"
            />
            <StatCard
              value="∞"
              label="console.log calls"
              sub="& counting ☕"
            />
            <StatCard value="1" label="Tagline to live by" sub="see quote" />
          </motion.div>

          {/* Terminal */}
          <motion.div
            variants={fadeUp}
            className="border-2 border-news-ink bg-news-ink text-news-paper overflow-hidden shadow-lg"
          >
            <div className="flex items-center gap-2 px-3 py-2 border-b border-news-paper/20">
              <span className="w-3 h-3 rounded-full bg-news-red" />
              <span className="w-3 h-3 rounded-full bg-news-paper/60" />
              <span className="w-3 h-3 rounded-full bg-news-paper/40" />
              <span className="ml-2 font-condensed text-xs tracking-[0.2em] uppercase text-news-paper/70">
                kashyap-p — zsh — 80×24
              </span>
            </div>
            <pre className="font-mono-plex text-[0.7rem] sm:text-xs leading-relaxed p-4 min-h-[280px] sm:min-h-[340px] overflow-x-auto custom-scroll whitespace-pre-wrap">
              {typed}
              <span className="inline-block w-2 h-4 bg-news-paper align-middle animate-pulse ml-0.5" />
            </pre>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

function StatCard({
  value,
  label,
  sub,
}: {
  value: string;
  label: string;
  sub: string;
}) {
  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className="border-2 border-news-ink bg-card p-4 flex flex-col justify-between"
    >
      <div className="font-headline font-black text-4xl sm:text-5xl text-news-red leading-none">
        {value}
      </div>
      <div className="mt-2">
        <div className="font-headline font-bold text-sm leading-tight">
          {label}
        </div>
        <div className="font-condensed text-[0.65rem] tracking-[0.16em] uppercase text-muted-foreground">
          {sub}
        </div>
      </div>
    </motion.div>
  );
}
