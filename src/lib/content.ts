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

export const CAPABILITIES = [
  {
    tag: "01 — Interfaces",
    title: "Web Design",
    body: "Futuristic, motion-rich interfaces built for real products — from brand and layout to production React, with an obsession for detail and performance.",
    points: ["Design systems", "Next.js · React", "3D & motion", "Figma / Framer"],
    accent: "from-blue to-blue-glow",
  },
  {
    tag: "02 — Intelligence",
    title: "AI Engineering",
    body: "LLM-powered products that actually ship — agents, RAG, and model integration wired cleanly into apps with the right guardrails.",
    points: ["LLM apps", "Agents & RAG", "AI SDK", "Model integration"],
    accent: "from-blue-glow to-purple",
  },
  {
    tag: "03 — Insight",
    title: "Data Science",
    body: "Turning raw data into decisions — analysis, modeling, and visualization that surface the signal and make it clear.",
    points: ["Analysis & ML", "Data viz", "Python · SQL", "Insights"],
    accent: "from-purple to-purple-glow",
  },
  {
    tag: "04 — Flow",
    title: "Automation & Systems",
    body: "The plumbing behind it all — pipelines, orchestration, and infrastructure that move data reliably and run without babysitting.",
    points: ["Pipelines", "Orchestration", "APIs & webhooks", "Databases"],
    accent: "from-purple-glow to-blue-glow",
  },
];

export const PROCESS = [
  { n: "01", t: "Discover", d: "Understand the goal, the data, and the people who'll use it." },
  { n: "02", t: "Design", d: "Shape the interface and the schema together — form and foundation." },
  { n: "03", t: "Build", d: "Ship production front-end and the pipelines that feed it." },
  { n: "04", t: "Scale", d: "Instrument, optimize, and harden for the long run." },
];
