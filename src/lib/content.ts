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
  /** What needed to be solved. */
  problem?: string;
  /** What was learned from the client/business, and how that shaped the build. */
  approach?: string;
  /** What was actually designed and built. */
  solution?: string;
  /** What exists behind the interface — the infrastructure. */
  system?: string;
  /** Full technology list for the case-study page (kept separate from the
   *  short `tags` chips shown on the homepage teaser card). */
  tech?: string[];
  /** What the system enables or improves. */
  outcome?: string;
  /** Optional embed URL — when set, the case-study page plays a real video
   *  in place of the placeholder panel. */
  videoUrl?: string;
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
    problem:
      "Jeromos Egyesület has run a dog rescue and adoption operation out of Baja, Hungary since 2007, but had no way to show available dogs online or help adopters find the right match — everything ran on word of mouth and manual back-and-forth.",
    approach:
      "The organization needed something they could run themselves: no developer on call every time a dog is adopted or a new one arrives. That meant content the team could manage directly, and a matching flow simple enough for an adopter to self-serve.",
    solution:
      "A public, always-current listing of dogs available for adoption, with an adopter-matching tool that narrows the list by the adopter's living situation and experience — so people land on dogs that actually fit their life before they ever make contact.",
    system:
      "A Next.js and TypeScript front end on Vercel, backed by a Neon Postgres database holding each dog's record, and Vercel Blob for photo storage. Each dog supports a multi-photo gallery with its own lightbox, and the organization edits listings directly — no developer in the loop for day-to-day updates.",
    outcome:
      "The organization now has a public, always-current adoption listing and a self-serve way for adopters to find a match, reducing the manual back-and-forth of matching dogs to homes.",
    tech: ["Next.js", "TypeScript", "Neon Postgres", "Vercel Blob", "Vercel"],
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
    problem:
      "BLAYA is a family-run dog boarding kennel in Csávoly, Hungary. It needed a site that could take booking inquiries directly and reassure prospective clients their dogs would be well cared for — and it needed to do that as a real, legally compliant business, not a placeholder page.",
    approach:
      "A boarding kennel sells trust before it sells a service, so the brief was as much about the legal groundwork and the gallery as it was about the booking flow — a site has to look after a family business the way the family looks after the dogs.",
    solution:
      "A site with a photo gallery, a booking inquiry flow, and the full set of legal pages a real business needs — privacy policy, terms of service, and an impressum — deployed to the client's own domain, blaya.hu.",
    system:
      "A PHP site with a SQLite-backed booking admin behind it — a calendar view for managing inquiries — currently being rolled out to the live site alongside the public-facing pages.",
    outcome:
      "BLAYA now takes booking inquiries directly through its own site instead of relying on word of mouth and phone calls, with the legal groundwork in place to operate compliantly.",
    tech: ["PHP", "SQLite", "Booking admin", "Legal & compliance pages"],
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
    problem:
      "RetfenyMozi is a small single-screen local cinema that needed a real booking system, not just a listings page — showtimes, seat selection, and payment, backed by infrastructure that could actually run in production without babysitting.",
    approach:
      "A one-screen cinema can't afford downtime or a fragile checkout on a Friday night, so the build prioritized a content layer the cinema can update itself and a payment path that's genuinely production-grade from day one, not bolted on later.",
    solution:
      "A Postgres-backed content layer for movies and showtimes, Stripe for checkout, and Resend for confirmation emails. The listings and showtimes are live now; seat selection and payment are the current build focus.",
    system:
      "Next.js on Vercel, PostgreSQL for movies/showtimes/bookings, Stripe for payment, Resend for transactional email, and a full CI/CD pipeline so changes ship safely without manual deploys.",
    outcome:
      "The site is live with real, current listings, and the booking and payment flow is the current focus — this project doubles as a demonstration of production-grade infrastructure, not just a front end.",
    tech: ["Next.js", "PostgreSQL", "Stripe", "Resend", "CI/CD"],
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

// The three worlds Nyx Nova works across — grouped from what used to be six
// separate capability cards, so the site reads as three areas of depth
// rather than a checklist. Icons are reused from CAPABILITY_ICONS as-is.
export const WORLDS: {
  tag: string;
  title: string;
  tagline: string;
  accent: string;
  iconKeys: CapabilityIconKey[];
  items: string[];
}[] = [
  {
    tag: "01",
    title: "Design",
    tagline: "Brand systems, websites, interfaces — the part people see.",
    accent: "from-blue to-blue-glow",
    iconKeys: ["brand", "interface"],
    items: ["Brand systems", "Websites", "Interfaces", "Design systems"],
  },
  {
    tag: "02",
    title: "Systems",
    tagline: "Backend, databases, APIs, automation — the part that has to hold up.",
    accent: "from-purple to-purple-glow",
    iconKeys: ["map", "systems", "automation"],
    items: ["Backend & databases", "APIs & integrations", "Automation & workflows", "Business & systems mapping"],
  },
  {
    tag: "03",
    title: "Intelligence",
    tagline: "AI, data, analytics — the part that makes it smarter over time.",
    accent: "from-purple-glow to-blue-glow",
    iconKeys: ["ai"],
    items: ["LLM apps & agents", "Data pipelines", "Analysis & visualization", "Intelligent workflows"],
  },
];

export const PROCESS = [
  { n: "01", t: "Discover", d: "Map the business — the goal, the process, the people it needs to work for." },
  { n: "02", t: "Architect", d: "Design the product, data and system before a single pixel is final." },
  { n: "03", t: "Design", d: "Shape the interface and visual language around what was just mapped." },
  { n: "04", t: "Build", d: "Ship the product — front end, backend, and the infrastructure underneath." },
  { n: "05", t: "Connect", d: "Wire up APIs, automation, and AI so the system actually runs itself." },
  { n: "06", t: "Launch", d: "Deploy, monitor, and keep improving — no disappearing once it's live." },
];

export const PROCESS_NOTE = "No disappearing into a black box. We stay aligned at every stage.";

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
  {
    quote:
      "I met Katalin through our shared passion for dogs. When she found out that I wanted to pursue this professionally, she kindly offered to create my website. I was genuinely excited because web design is something I know absolutely nothing about.\n\nI had a general idea of how I wanted the website to work, along with a few preferences for the colors and overall feel, but from that point on I trusted Katalin completely. The final result exceeded all of my expectations. She not only brought my ideas to life but also came up with so many creative suggestions that I would never have thought of myself.\n\nWhat makes her work even more valuable is that she didn't just build a beautiful website, she created a system that genuinely supports my business. She automated so many processes, from appointment scheduling and calendar integration to connecting everything with my Gmail and making everyday tasks much smoother. These are the kinds of things I would never have thought about on my own, yet they save me time every single day.\n\nWhat I appreciate most is that our collaboration didn't end once the website was finished. We still regularly come up with new ideas to improve it, make it even more practical, and take it to the next level. Every time, Katalin approaches those ideas with creativity, professionalism, and a genuine willingness to help.\n\nShe has become a part of my business, and I honestly wouldn't have it any other way. It gives me complete peace of mind knowing that my website couldn't be in better hands.",
    initials: "BB",
    name: "B. Bernadett",
    role: "CEO · Blaya",
    accent: "from-purple to-blue-glow",
  },
];

// "Tailored, not templated" philosophy section copy.
export const PHILOSOPHY = {
  eyebrow: "// tailored, not templated",
  headline: "Your website is the face of your business.",
  intro:
    "It's often the first thing people see. It needs to make your business understandable, memorable and trustworthy — while reflecting the people and the work behind it.",
  subhead: "One size doesn't fit all.",
  body:
    "Every business has a different personality, a different audience, different goals, different workflows, different problems, and different systems running underneath. I work closely with each client throughout the process — not to hand off a template, but to make sure the result actually reflects the business, and that we stay aligned from first idea to final launch.",
  analogyLabel: "Think of it like tailoring a suit.",
  analogy:
    "You wouldn't design one suit, put it on everyone, and call it a day. We're all different. The point is to make sure it fits you.",
  closing: "Your website should fit your business, not the other way around.",
  steps: ["Audience", "Brand", "Goals", "Workflow", "System"],
};

// System-architecture section: a small node graph, not a literal diagram —
// see ArchitectureDiagram.tsx for layout/animation.
export const ARCHITECTURE = {
  eyebrow: "// how it connects",
  headline: "One system, not six vendors.",
  sub: "Everything starts with the business at the center — design, systems and intelligence connect around it instead of living in separate tools with separate people.",
  nodes: [
    { id: "nyx", label: "NYX NOVA", row: 0 },
    { id: "design", label: "Design", row: 1 },
    { id: "systems", label: "Systems", row: 1 },
    { id: "interface", label: "Interface", row: 2 },
    { id: "api", label: "API", row: 2 },
    { id: "data", label: "Data", row: 3 },
    { id: "ai", label: "AI / ML", row: 4 },
    { id: "automation", label: "Automation", row: 5 },
    { id: "result", label: "Result", row: 6 },
  ] as { id: string; label: string; row: number }[],
  edges: [
    ["nyx", "design"],
    ["nyx", "systems"],
    ["design", "interface"],
    ["systems", "api"],
    ["interface", "data"],
    ["api", "data"],
    ["data", "ai"],
    ["ai", "automation"],
    ["automation", "result"],
  ] as [string, string][],
};
