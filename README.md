# The Developer Times — Kashyap Patel

> _A Newspaper of Code, Craft & Curiosity_ — a newspaper-style developer portfolio with cinematic Framer Motion animations, built from [kashyap-p](https://github.com/kashyap-p)'s real GitHub profile.

🌐 **Live site: https://the-developer-times.vercel.app**

![Deployed on Vercel](https://img.shields.io/badge/Live-Vercel-black?logo=vercel) ![Built with Next.js 16](https://img.shields.io/badge/Next.js-16-black) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8) ![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-ff0080)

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

## ☁️ Deploy to Vercel

This project is Vercel-ready. Two ways to deploy:

### Option A — Dashboard import (recommended, enables auto-deploy on every push)
1. Go to **https://vercel.com/new**
2. Import the GitHub repo **`kashyap-p/the-developer-times`**
3. Vercel auto-detects Next.js — keep the defaults and click **Deploy**
4. (Optional) For persistent contact-form storage, add a Vercel Postgres database and set `DATABASE_URL` in **Settings → Environment Variables**

### Option B — Vercel CLI
```bash
bunx vercel        # link & deploy a preview
bunx vercel --prod # promote to production
```

> **Note on the contact form:** On Vercel's default serverless filesystem, SQLite doesn't persist between requests. The contact form will still **accept submissions and show the success toast**, but messages won't be saved durably. To persist them, connect **Vercel Postgres** (or Turso) and set `DATABASE_URL`. See `.env.example` for details.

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
