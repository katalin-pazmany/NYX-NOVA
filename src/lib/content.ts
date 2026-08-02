import type { CapabilityIconKey } from "@/components/CapabilityIcons";

export type WorkItem = {
  slug: string;
  tag: string;
  name: string;
  kind: string;
  desc: string;
  tags: string[];
  href?: string;
  repoHref?: string;
  brief?: string;
  approach?: string;
  outcome?: string;
  comingSoon?: boolean;
};

export const WORK: WorkItem[] = [
  {
    slug: "jeromos",
    tag: "01 — Nonprofit",
    name: "Jeromos Egyesület",
    kind: "Nonprofit · Full-stack",
    desc: "Adoption platform for a dog rescue in Baja, Hungary — dog listings and an adopter-matching tool built to get more dogs into homes.",
    tags: ["Next.js", "TypeScript", "Community"],
    href: "https://jeromos-one.vercel.app",
    repoHref: "https://github.com/katalin-pazmany/jeromos",
    brief:
      "Jeromos Egyesület has run a dog rescue and adoption operation out of Baja, Hungary since 2007, but had no way to show available dogs online or help adopters find the right match.",
    approach:
      "I designed and built a Next.js site listing dogs available for adoption, with an adopter-matching tool that narrows the list by the adopter's living situation and experience. Content is managed directly by the organization.",
    outcome:
      "The organization now has a public, always-current adoption listing and a self-serve way for adopters to find a match, reducing the manual back-and-forth of matching dogs to homes.",
  },
  {
    slug: "blaya",
    tag: "02 — Local business",
    name: "BLAYA Kutyapanzió",
    kind: "Local business · Site + booking",
    desc: "Booking site for a family-run dog boarding kennel — gallery, inquiry flow, and full legal/compliance pages, live on its own domain.",
    tags: ["HTML/PHP", "Booking", "Client site"],
    href: "https://blaya.hu",
    repoHref: "https://github.com/katalin-pazmany/Blaya",
    brief:
      "BLAYA is a family-run dog boarding kennel in Csávoly, Hungary, that needed a site to take booking inquiries and reassure prospective clients their dogs would be well cared for.",
    approach:
      "I built a site with a photo gallery, a booking inquiry flow, and the full set of legal pages a real business needs — privacy policy, terms of service, and an impressum — then deployed it to the client's own domain, blaya.hu.",
    outcome:
      "BLAYA now takes booking inquiries directly through its own site instead of relying on word of mouth and phone calls, with the legal groundwork in place to operate compliantly.",
  },
  {
    slug: "retfenymozi",
    tag: "03 — Local business",
    name: "RetfenyMozi",
    kind: "Local business · In progress",
    desc: "A single-screen cinema's booking system — listings, showtimes, Postgres-backed content, Stripe payments and email confirmations, full CI/CD pipeline.",
    tags: ["Next.js", "Postgres", "Stripe", "CI/CD"],
    href: "https://reti-feny-cinema.vercel.app",
    repoHref: "https://github.com/katalin-pazmany/RetiFenyCinema",
    brief:
      "RetfenyMozi is a small single-screen local cinema that needed a real booking system, not just a listings page — showtimes, seat selection, and payment, backed by infrastructure that could actually run in production.",
    approach:
      "I'm building this end to end: a Postgres-backed content layer for movies and showtimes, Stripe for checkout and Resend for confirmation emails, and a full CI/CD pipeline so changes ship safely. The listings and showtimes are live; booking is in active development.",
    outcome:
      "The site is live with real, current listings, and the booking and payment flow is the current focus — this project doubles as a demonstration of production-grade infrastructure, not just a front end.",
  },
  {
    slug: "coming-soon",
    tag: "04 — Next",
    name: "Coming soon",
    kind: "In progress",
    desc: "Something new is in the works — check back soon.",
    tags: [],
    comingSoon: true,
  },
];

export const CAPABILITIES: {
  tag: string;
  title: string;
  body: string;
  points: string[];
  accent: string;
  icon: CapabilityIconKey;
}[] = [
  {
    tag: "01 — Foundation",
    title: "Business & Systems Mapping",
    body: "Before anything gets designed or built, I map how the business actually works — the structure, the processes, the gaps — so what ships solves the real problem, not a guessed one.",
    points: ["Process mapping", "Ops audit", "Requirements", "Systems architecture"],
    accent: "from-blue to-blue-glow",
    icon: "map",
  },
  {
    tag: "02 — Identity",
    title: "Brand",
    body: "Visual identity built to match how the business wants to be seen — logo, palette, voice, applied consistently everywhere it shows up.",
    points: ["Visual identity", "Brand guidelines", "Positioning", "Voice & tone"],
    accent: "from-blue-glow to-purple",
    icon: "brand",
  },
  {
    tag: "03 — Interface",
    title: "Web Design & Interfaces",
    body: "Futuristic, motion-rich interfaces built for real products — from layout to production React, with an obsession for detail and performance.",
    points: ["Design systems", "Next.js · React", "3D & motion", "Figma / Framer"],
    accent: "from-purple to-purple-glow",
    icon: "interface",
  },
  {
    tag: "04 — Engineering",
    title: "Systems & Backend",
    body: "The infrastructure behind the interface — databases, APIs, and the pipelines that move data reliably and keep running without babysitting.",
    points: ["APIs & databases", "Pipelines", "Cloud infra", "Integrations"],
    accent: "from-purple-glow to-blue-glow",
    icon: "systems",
  },
  {
    tag: "05 — Automation",
    title: "Automation & Workflows",
    body: "Manual busywork replaced with systems that run themselves — internal ops or customer-facing flows, wired up once and left alone.",
    points: ["Workflow automation", "Integrations", "Ops tooling", "Scheduled jobs"],
    accent: "from-blue to-purple",
    icon: "automation",
  },
  {
    tag: "06 — Intelligence",
    title: "AI Engineering & Data Science",
    body: "LLM-powered products that actually ship, and the data work behind good decisions — agents, RAG, model integration, analysis, and visualization.",
    points: ["LLM apps", "Agents & RAG", "Analysis & ML", "Data viz"],
    accent: "from-purple-glow to-blue",
    icon: "ai",
  },
];

export const PROCESS = [
  { n: "01", t: "Discover", d: "Map the business — the goal, the process, the people it needs to work for." },
  { n: "02", t: "Design", d: "Shape the brand and the interface together, with the systems underneath already in mind." },
  { n: "03", t: "Build", d: "Ship the product — front end, backend, and the automations that keep it running." },
  { n: "04", t: "Scale", d: "Instrument, optimize, and harden it for the long run." },
];

export const TESTIMONIALS = [
  {
    quote:
      "Katalin's most defining quality is her unwavering work ethic. She consistently goes above and beyond what is required. She is a proactive thinker who anticipates problems before they arise, ensuring a smooth and efficient workflow.",
    initials: "DS",
    name: "Daniel Stapleton",
    role: "Operations Team Leader · PepsiCo UK & Ireland",
    accent: "from-blue to-blue-glow",
  },
  {
    quote:
      "Katalin volunteered to improve our employee communications, creating original PowerPoint templates that exceeded my own expectations. She developed and iterated ideas to produce stunning animated presentations that we continue to use to this day — without seeking any extra recognition.",
    initials: "NT",
    name: "Nick Teasdale",
    role: "Senior Operations Manager · PepsiCo UK & Ireland",
    accent: "from-blue-glow to-purple",
  },
  {
    quote:
      "Working with Katalin has been genuinely one of the highlights of my time at Liverpool. She brings a great balance of calm organisation and real technical energy that makes any project run smoother — the kind of person who has things sorted before others have even asked the question.",
    initials: "BK",
    name: "Bhanuja Kumar",
    role: "MSc Data Science & AI · University of Liverpool",
    accent: "from-purple to-purple-glow",
  },
];
