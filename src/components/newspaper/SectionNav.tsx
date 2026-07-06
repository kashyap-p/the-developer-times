"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

const sections = [
  { id: "about", label: "Profile" },
  { id: "projects", label: "The Builds" },
  { id: "skills", label: "Classifieds" },
  { id: "contact", label: "Wire Room" },
];

export function SectionNav() {
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="sticky top-0 z-30 bg-background/95 backdrop-blur-sm border-y border-news-ink">
      <div className="mx-auto max-w-7xl px-4">
        <ul className="flex items-center gap-3 sm:gap-6 overflow-x-auto custom-scroll">
          <li className="shrink-0 py-2.5 flex items-center gap-2">
            <span className="font-headline font-black text-base sm:text-lg leading-none tracking-tight text-news-ink">
              The Dev Times
            </span>
            <span className="hidden md:inline font-condensed text-[0.65rem] tracking-[0.2em] uppercase text-news-red">
              ▌ In This Edition
            </span>
          </li>
          {sections.map((s) => (
            <li key={s.id} className="shrink-0">
              <a
                href={`#${s.id}`}
                className="relative inline-block px-3 py-2.5 font-condensed text-sm tracking-[0.18em] uppercase transition-colors hover:text-news-red"
              >
                <span className={active === s.id ? "text-news-red" : "text-foreground/80"}>
                  {s.label}
                </span>
                {active === s.id && (
                  <motion.span
                    layoutId="section-underline"
                    className="absolute left-2 right-2 bottom-1 h-[3px] bg-news-red"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
