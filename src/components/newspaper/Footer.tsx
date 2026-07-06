"use client";

import { portfolio } from "@/lib/portfolio-data";

function FooterCol({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h5 className="font-condensed text-xs tracking-[0.25em] uppercase text-news-red mb-2">
        {title}
      </h5>
      <div className="font-serif-body text-news-paper/70">{children}</div>
    </div>
  );
}

export function NewspaperFooter() {
  return (
    <footer className="mt-auto bg-news-ink text-news-paper">
      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="double-rule-bottom border-news-paper/30 pb-6 mb-6">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <div className="font-headline font-black text-3xl sm:text-4xl tracking-tight">
                The Developer Times
              </div>
              <p className="font-condensed text-sm tracking-[0.2em] uppercase text-news-paper/60 mt-1">
                {portfolio.name} · {portfolio.role} · {portfolio.location}{" "}
                {portfolio.flag}
              </p>
            </div>
            <div className="font-headline italic text-news-paper/70 text-sm sm:text-base max-w-sm">
              &ldquo;{portfolio.tagline}&rdquo;
            </div>
          </div>
        </div>

        {/* Colophon grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-sm">
          <FooterCol title="Sections">
            <a href="#about" className="hover:text-news-red transition-colors block py-0.5">
              Profile
            </a>
            <a href="#projects" className="hover:text-news-red transition-colors block py-0.5">
              The Builds
            </a>
            <a href="#skills" className="hover:text-news-red transition-colors block py-0.5">
              Classifieds
            </a>
            <a href="#contact" className="hover:text-news-red transition-colors block py-0.5">
              Wire Room
            </a>
          </FooterCol>
          <FooterCol title="Connect">
            <a
              href={portfolio.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-news-red transition-colors block py-0.5"
            >
              GitHub
            </a>
            <a
              href={`mailto:hello@${portfolio.handle}.dev`}
              className="hover:text-news-red transition-colors block py-0.5"
            >
              Email
            </a>
            <span className="block py-0.5 text-news-paper/60">
              {portfolio.openTo.join(" · ")}
            </span>
          </FooterCol>
          <FooterCol title="Colophon">
            <span className="block py-0.5 text-news-paper/60">
              Set in Playfair Display &amp; Lora
            </span>
            <span className="block py-0.5 text-news-paper/60">
              Bebas Neue for labels
            </span>
            <span className="block py-0.5 text-news-paper/60">
              IBM Plex Mono for the wire
            </span>
            <span className="block py-0.5 text-news-paper/60">
              Animated with Framer Motion
            </span>
          </FooterCol>
          <FooterCol title="Printed">
            <span className="block py-0.5 text-news-paper/60">
              Next.js 16 · TypeScript
            </span>
            <span className="block py-0.5 text-news-paper/60">
              Tailwind CSS · shadcn/ui
            </span>
            <span className="block py-0.5 text-news-paper/60">
              No trees harmed
            </span>
          </FooterCol>
        </div>

        <div className="mt-8 pt-4 border-t border-news-paper/20 flex flex-col sm:flex-row items-center justify-between gap-2 font-condensed text-xs tracking-[0.18em] uppercase text-news-paper/50">
          <span>
            © {new Date().getFullYear()} {portfolio.name}. All headlines
            reserved.
          </span>
          <span>★ This paper was typeset in code ★</span>
        </div>
      </div>
    </footer>
  );
}
