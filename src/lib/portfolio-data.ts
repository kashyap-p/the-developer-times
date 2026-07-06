export const portfolio = {
  name: "Kashyap Patel",
  handle: "kashyap-p",
  role: "Full-Stack Developer",
  location: "India",
  flag: "🇮🇳",
  openTo: ["Full-time", "Freelance", "Open Source"],
  tagline:
    "Write code that is easy to read, easier to test, and built to scale.",
  building: "ClaimSight — a 9-agent insurance claims adjudication copilot",
  learning: ["System Design", "AWS Cloud Architecture", "Three.js / WebGL"],
  askMeAbout: ["React", "Node.js", "MongoDB", "TypeScript", "AI Agents"],
  funFact: "I debug with console.log and optimism ☕",
  nextTargets: ["Kubernetes", "GraphQL Subscriptions", "WebRTC", "Rust"],
  githubUrl: "https://github.com/kashyap-p",
  bio: [
    "Kashyap Patel is a full-stack developer based in India, currently building ClaimSight — a nine-agent insurance claims adjudication copilot that pairs retrieval-augmented generation over a policy corpus with vision-based damage assessment, fraud detection, and a cited adjudication pipeline finished by an auditor QA gate.",
    "His craft spans pixel-perfect frontends in React and Next.js, REST and GraphQL backends on Node.js and Flask, multi-agent workflows with LangGraph and LangChain, and DevOps on Docker, AWS and Vercel. He is presently sharpening his command of system design, AWS cloud architecture, and immersive Three.js scenes.",
    "When he is not shipping, Kashyap is contributing to open source, experimenting with multimodal AI, and chasing his next targets — Kubernetes, GraphQL subscriptions, WebRTC and a little bit of Rust. He is open to full-time roles, freelance work and open-source collaborations.",
  ],
};

export const skills = {
  Frontend: [
    "React",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Three.js",
    "Framer Motion",
  ],
  "Backend & APIs": [
    "Node.js",
    "Express",
    "GraphQL",
    "Python",
    "Flask",
    "REST",
  ],
  "Databases & Caching": [
    "MongoDB",
    "PostgreSQL",
    "Redis",
    "Prisma",
    "Supabase",
  ],
  "AI / Agents": [
    "LangGraph",
    "LangChain",
    "RAG",
    "Multimodal AI",
    "Vector DBs",
  ],
  "DevOps & Tools": [
    "Docker",
    "AWS (EC2/S3/Lambda)",
    "Vercel",
    "Linux",
    "CI/CD",
    "Git",
  ],
};

export type Project = {
  id: string;
  name: string;
  category: string;
  kicker: string;
  headline: string;
  description: string;
  tags: string[];
  repo: string;
  live: string;
  featured?: boolean;
  accent?: string;
};

export const projects: Project[] = [
  {
    id: "claimsight",
    name: "ClaimSight",
    category: "AI · Insurtech",
    kicker: "LEAD STORY",
    headline: "Nine Agents, One Verdict: The Adjudication Copilot",
    description:
      "A multi-modal, multi-agent workflow that adjudicates insurance claims end-to-end. RAG over a policy corpus, vision-based damage assessment, fraud detection, cited adjudication and an auditor QA gate. Not just an API wrapper.",
    tags: ["LangGraph", "RAG", "Vision AI", "Python", "Flask", "Multi-Agent"],
    repo: "https://github.com/kashyap-p/claimsight",
    live: "https://claimsight-steel.vercel.app/",
    featured: true,
    accent: "#a01c14",
  },
  {
    id: "photowala",
    name: "Photowala",
    category: "Full-Stack",
    kicker: "FRONT PAGE",
    headline: "A Photo-Sharing Marketplace, Brought to Print",
    description:
      "Full-stack photo-sharing and marketplace platform. Upload, discover and showcase photos with JWT auth, Cloudinary CDN image delivery, lazy-loading galleries, user profiles, likes and comments — fully responsive.",
    tags: ["Node.js", "Cloudinary", "JWT", "MongoDB", "Responsive"],
    repo: "https://github.com/kashyap-p/photowala-bayad",
    live: "https://photowala-bayad.vercel.app",
    featured: true,
    accent: "#6b5b3e",
  },
  {
    id: "wanderlust",
    name: "Wanderlust",
    category: "Travel · Marketplace",
    kicker: "TRAVEL DESK",
    headline: "An Airbnb-Style Travel Listings Rebuild",
    description:
      "Modern travel-listings platform rebuilt Airbnb-style. Live search, ten category filters, key-free maps, JWT auth, dark mode, favorites and a fully responsive interface.",
    tags: ["Node.js", "Maps", "JWT", "Dark Mode", "Filters"],
    repo: "https://github.com/kashyap-p/Wanderlust---Nodejs-Project",
    live: "https://wanderlust-nodejs-project-rho.vercel.app/",
    featured: true,
    accent: "#2f4858",
  },
  {
    id: "weather-tracker",
    name: "Weather Tracker",
    category: "Frontend · UI",
    kicker: "WEATHER DESK",
    headline: "Glassmorphism, Particles & Zero API Keys",
    description:
      "A live weather dashboard with glassmorphism UI, dynamic backgrounds, particle effects and animated weather icons. No API key needed — just open it and it works.",
    tags: ["Glassmorphism", "Particles", "Vanilla JS", "Animation"],
    repo: "https://github.com/kashyap-p/weather-tracker",
    live: "https://kashyap-p.github.io/weather-tracker/",
    featured: false,
    accent: "#4a5d3a",
  },
  {
    id: "amberpress",
    name: "AmberPress",
    category: "Experiment",
    kicker: "BACK PAGES",
    headline: "A Quiet Experiment in Publishing",
    description:
      "An experimental publishing project exploring structured content, typography and the seam between print and screen.",
    tags: ["Experiment", "Typography"],
    repo: "https://github.com/kashyap-p/amberpress",
    live: "https://amberpress.vercel.app",
    featured: false,
    accent: "#8a6d3b",
  },
];

export const learningTracks = [
  {
    title: "System Design & Scalability",
    emoji: "🏗️",
    items: ["Scaling", "Load Balancing", "Caching Strategies"],
  },
  {
    title: "AWS Cloud Architecture",
    emoji: "☁️",
    items: ["EC2", "S3", "Lambda", "IAM", "CloudFront"],
  },
  {
    title: "Three.js & React Three Fiber",
    emoji: "🎨",
    items: ["WebGL", "Shaders", "Immersive 3D Scenes"],
  },
];

export const tickerHeadlines = [
  "BREAKING: Full-stack developer ships 9-agent claims copilot",
  "MARKETS: TypeScript demand up 12% this quarter",
  "WEATHER: Cloudy with a chance of console.log",
  "OPINION: 'Read code twice, write it once' — local dev",
  "SPORTS: React defeats bugs in straight sets",
  "WORLD: India-based builder open to new commissions",
  "TECH: RAG pipelines cited as most-cited story of the year",
];
