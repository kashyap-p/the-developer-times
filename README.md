# The Developer Times — Kashyap Patel

> _A Newspaper of Code, Craft & Curiosity_ — a newspaper-style developer portfolio with cinematic Framer Motion animations, built from [kashyap-p](https://github.com/kashyap-p)'s real GitHub profile.

![Built with Next.js 16](https://img.shields.io/badge/Next.js-16-black) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8) ![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-ff0080)

## ✨ Features

- **Cinematic 3-second newspaper intro** that plays once per session (skippable)
- **Live masthead date** that auto-updates every day
- **Front-page lead story** with animated headline & byline
- **The Builds** — searchable, tag-filterable project showcase with a detail modal; every project links to its **live deployment** + GitHub source
- **The Classifieds** — skills organized as newspaper "desks"
- **Quick Stats** — a live typewriter terminal
- **The Wire Room** — a working contact form (Prisma + SQLite backend)
- **Modern interactive scrollbars**, spotlight cursor, tilt cards, magnetic buttons, skill marquee
- Custom **newspaper-style SVG favicon**
- Fully **responsive** (mobile-first) with a sticky footer

## 🛠 Tech Stack

- **Next.js 16** (App Router) + **TypeScript 5**
- **Tailwind CSS 4** + **shadcn/ui** (New York)
- **Framer Motion 12** for animations
- **Prisma ORM** + **SQLite** for the contact form
- **Lucide** icons, **Playfair Display / Lora / Bebas Neue / IBM Plex Mono** fonts

## 🚀 Getting Started

```bash
# 1. Install dependencies
bun install

# 2. Set up the database
cp .env.example .env
bun run db:push

# 3. Start the dev server
bun run dev
```

The app runs on `http://localhost:3000`.

## 📰 Sections

| # | Section | What's there |
|---|---------|--------------|
| 01 | **The Profile** | Multi-column article about the developer, with drop cap & pull quote |
| 02 | **The Builds** | Searchable project showcase with live links + detail modal |
| 03 | **The Classifieds** | Skills as five newspaper "desks" |
| 04 | **On the Horizon** | Currently learning + next targets |
| 05 | **Quick Stats** | Animated typewriter terminal + stat cards |
| 06 | **The Wire Room** | Working contact form (saves to SQLite) |

## 📄 License

MIT — feel free to use this as a template for your own newspaper-style portfolio.

---

_Set in Playfair Display & Lora. No trees were harmed in the making of this paper._
