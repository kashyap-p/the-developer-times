"use client";

import { tickerHeadlines } from "@/lib/portfolio-data";

export function TickerBar() {
  const items = [...tickerHeadlines, ...tickerHeadlines];
  return (
    <div className="bg-news-ink text-news-paper overflow-hidden border-y-2 border-news-ink">
      <div className="flex items-center">
        <div className="shrink-0 bg-news-red text-news-paper px-3 py-1.5 font-condensed text-sm tracking-[0.2em] uppercase z-10 relative">
          ● Live
        </div>
        <div className="relative flex-1 overflow-hidden">
          <div className="flex animate-ticker whitespace-nowrap will-change-transform">
            {items.map((h, i) => (
              <span
                key={i}
                className="font-condensed text-sm tracking-[0.12em] uppercase px-6 py-1.5 inline-flex items-center"
              >
                {h}
                <span className="ml-6 text-news-red">◆</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
