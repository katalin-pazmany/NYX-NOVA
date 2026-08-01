# Nyx Nova Content & Structure Relaunch Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the placeholder content on the Nyx Nova portfolio site (fictional projects, fabricated stats, `mailto:`-only contact) with real content: three real shipped projects with case study pages, an About section, social links, and a working contact form.

**Architecture:** Extract the site's content data (work items, capabilities, process steps) into a single `src/lib/content.ts` module so both the homepage grid and new `/work/[slug]` case study pages read from one source of truth. Add two new components (`About`, `ContactForm`) and one new API route (`/api/contact`) that sends mail via Resend, reusing the lazy-Resend-client pattern already used in Katalin's other project (RetfenyMozi) so a missing `RESEND_API_KEY` fails at request time, not at build time.

**Tech Stack:** Next.js 16 (App Router), React 19, TypeScript, Tailwind v4, `resend` (new dependency, pinned to `^6.18.0` to match the sibling project).

## Global Constraints

- Next.js 16 dynamic route `params` (and `generateMetadata`'s `params`) are `Promise<{ slug: string }>` and MUST be awaited — confirmed against `node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/dynamic-routes.md` in this repo. Do not write synchronous `params` access; it will not compile against this Next.js version.
- This repository has no test framework configured (`package.json` has no `test` script, no Jest/Vitest). Per the spec's own Testing section, verification for this plan is `npm run lint`, `npm run build`, and manual dev-server checks — not automated unit tests. Do not add a test framework as a side effect of this plan; that's out of scope.
- Path alias `@/*` maps to `./src/*` (see `tsconfig.json`).
- Follow existing styling conventions: reuse the `.glass`, `.pill`, `.reveal`, `text-gradient` utility classes from `src/app/globals.css` and the `Reveal` component for scroll-in animation — do not introduce new animation patterns.
- All copy is pre-approved in the spec (`docs/superpowers/specs/2026-08-02-content-relaunch-design.md`) — use it verbatim, do not paraphrase.
- Case study pages ship with a "Screenshots coming soon" placeholder block instead of real images (Katalin will supply images in a later pass).
- `npm install` has already been run in this working copy (`node_modules` exists) — no need to reinstall before running `npm run build`.
- **Baseline lint state:** `npm run lint` on the unmodified `main` branch already fails with 2 pre-existing errors unrelated to this plan: `src/components/ParticleField.tsx:65` (`react-hooks/set-state-in-effect`) and `src/components/scene/MorphParticles.tsx:120` (`prefer-const`). Neither file is touched by this plan — fixing them is out of scope (unrelated refactor). The codebase also has an existing stylistic pattern of `//`-prefixed monospace labels (e.g. `// what I do`) written as bare JSX text, which trips `react/jsx-no-comment-textnodes`; every code block in this plan writes these as `{"// label"}` (wrapped in braces) instead, which renders identically but avoids the false positive — use that form exactly as written in each task's code, don't "simplify" it back to bare text.

---

### Task 1: Add Resend dependency and lazy client

**Files:**
- Modify: `package.json`
- Create: `src/lib/resend-client.ts`

**Interfaces:**
- Produces: `resend` — a `Resend` instance (from the `resend` package) importable as `import { resend } from "@/lib/resend-client"`. Calling any method on it (e.g. `resend.emails.send(...)`) lazily constructs the real client on first access.

- [ ] **Step 1: Install the `resend` package**

Run: `cd <repo> && npm install resend@^6.18.0`

Expected: `package.json` and `package-lock.json` gain a `resend` entry; command exits 0.

- [ ] **Step 2: Create the lazy Resend client**

Create `src/lib/resend-client.ts`:

```ts
import { Resend } from "resend";

let client: Resend | undefined;

function getClient(): Resend {
  if (!client) {
    client = new Resend(process.env.RESEND_API_KEY!);
  }
  return client;
}

// Lazily constructed behind a Proxy so importing this module never reads or
// validates RESEND_API_KEY. Resend's constructor throws synchronously on a
// falsy key, which would otherwise fail `next build` in any environment
// (including this one, before Katalin has created a Resend account) that
// doesn't have the key set yet. The constructor only runs on first real
// property access, i.e. the first actual API call.
export const resend = new Proxy({} as Resend, {
  get(_target, prop, receiver) {
    return Reflect.get(getClient(), prop, receiver);
  },
});
```

- [ ] **Step 3: Verify the build still succeeds with no `RESEND_API_KEY` set**

Run: `npm run build`

Expected: build succeeds (this file isn't imported anywhere yet, so this step mainly confirms no syntax/type errors). If `RESEND_API_KEY` were read eagerly, this would still pass at this step since nothing imports the module yet — the real proof comes in Task 5.

- [ ] **Step 4: Commit**

```bash
git add package.json package-lock.json src/lib/resend-client.ts
git commit -m "Add Resend dependency and lazy client"
```

---

### Task 2: Extract content data model

**Files:**
- Create: `src/lib/content.ts`

**Interfaces:**
- Produces:
  - `type WorkItem = { slug: string; tag: string; name: string; kind: string; desc: string; tags: string[]; href?: string; repoHref?: string; brief?: string; approach?: string; outcome?: string; comingSoon?: boolean }`
  - `WORK: WorkItem[]` — 4 items, slugs `"jeromos"`, `"blaya"`, `"retfenymozi"`, `"coming-soon"` (last one has `comingSoon: true`, no `href`/`repoHref`/`brief`/`approach`/`outcome`).
  - `CAPABILITIES: { tag: string; title: string; body: string; points: string[]; accent: string }[]` — 4 items, same content currently inline in `src/app/page.tsx`.
  - `PROCESS: { n: string; t: string; d: string }[]` — 4 items, same content currently inline in `src/app/page.tsx`.

- [ ] **Step 1: Create `src/lib/content.ts`**

```ts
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
```

- [ ] **Step 2: Verify it compiles**

Run: `npx tsc --noEmit`

Expected: no errors (this file isn't imported yet, but this catches syntax/type mistakes in isolation).

- [ ] **Step 3: Commit**

```bash
git add src/lib/content.ts
git commit -m "Extract WORK/CAPABILITIES/PROCESS content into src/lib/content.ts"
```

---

### Task 3: Rewrite the homepage to use the content module, remove fabricated stats, link Work cards

**Files:**
- Modify: `src/app/page.tsx` (full rewrite)

**Interfaces:**
- Consumes: `WORK`, `CAPABILITIES`, `PROCESS` from `@/lib/content` (Task 2).
- Produces: homepage renders unchanged for Hero/Capabilities/Process-steps; Work cards are now links to `/work/{slug}` (added in Task 7) except the `comingSoon` card; the fabricated `STATS` row is gone.

- [ ] **Step 1: Replace `src/app/page.tsx` with the following**

```tsx
import ParticleField from "@/components/ParticleField";
import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import { CAPABILITIES, PROCESS, WORK } from "@/lib/content";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <ParticleField />
      <Nav />

      <main id="top" className="relative z-10">
        {/* ------------------------------ HERO ------------------------------ */}
        <section className="relative min-h-[100svh] flex flex-col items-center justify-center px-5 text-center">
          <Reveal
            as="h1"
            delay={80}
            className="max-w-4xl text-4xl sm:text-6xl md:text-7xl font-semibold leading-[1.03] tracking-tight"
          >
            <span className="text-gradient">I design interfaces</span>
            <br />
            and build the systems behind them
          </Reveal>

          <Reveal
            as="p"
            delay={160}
            className="mt-7 max-w-xl text-base sm:text-lg text-white/60 leading-relaxed"
          >
            I&apos;m a designer and builder working across web design, AI
            engineering, data science, and automation — crafting the interfaces
            and the intelligent systems that power them, end to end.
          </Reveal>

          <Reveal delay={240} className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#work"
              className="group relative inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue to-purple px-6 py-3 text-sm font-medium text-white shadow-[0_8px_40px_-8px_rgba(90,60,220,0.7)] hover:shadow-[0_10px_50px_-6px_rgba(120,80,255,0.85)] transition-all"
            >
              View my work
              <span className="transition-transform group-hover:translate-x-0.5">→</span>
            </a>
            <a
              href="#capabilities"
              className="pill inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-white/80 hover:text-white hover:border-white/25 transition-colors"
            >
              What I do
            </a>
          </Reveal>

        </section>

        {/* ------------------------------ ABOUT ------------------------------ */}
        <section id="about" className="relative px-5 py-28 sm:py-36">
          <div className="mx-auto max-w-3xl">
            <Reveal>
              <p className="text-sm font-mono text-purple-glow/80 mb-3">{"// about"}</p>
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight">
                One person, <span className="text-gradient">start to finish</span>
              </h2>
              <p className="mt-6 text-white/60 text-lg leading-relaxed">
                I&apos;m Katalin Pazmány. I bring a finance background to every
                engagement, which means I start by understanding the business
                case, not just the interface. I&apos;m complementing that with
                a Data Science &amp; AI degree at the University of Liverpool,
                giving me a technical grounding to match. I design and build
                end to end — interface, backend, and the systems that connect
                them — so there&apos;s no handoff gap between what&apos;s
                designed and what ships. Precision is non-negotiable for me —
                the kind of detail most people don&apos;t notice until
                it&apos;s missing. Recent work includes an adoption platform
                for a nonprofit dog rescue, a booking site for a family-run
                boarding kennel, and a ticketing system for a local cinema
                with live payments and a full CI/CD pipeline.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="https://github.com/katalin-pazmany"
                  target="_blank"
                  rel="noreferrer"
                  className="pill inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-white/75 hover:text-white transition-colors"
                >
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/katalin-pazmany"
                  target="_blank"
                  rel="noreferrer"
                  className="pill inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-white/75 hover:text-white transition-colors"
                >
                  LinkedIn
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---------------------------- MARQUEE ----------------------------- */}
        <section className="relative py-6 border-y border-line overflow-hidden">
          <Marquee />
        </section>

        {/* -------------------------- CAPABILITIES -------------------------- */}
        <section id="capabilities" className="relative px-5 py-28 sm:py-36">
          <div className="mx-auto max-w-6xl">
            <Reveal className="max-w-2xl">
              <p className="text-sm font-mono text-purple-glow/80 mb-3">{"// what I do"}</p>
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight">
                One person, the <span className="text-gradient">whole stack</span>
              </h2>
              <p className="mt-4 text-white/55 text-lg">
                Design and engineering aren&apos;t separate steps — I build both, so the
                interface and the infrastructure move as one.
              </p>
            </Reveal>

            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {CAPABILITIES.map((c, i) => (
                <Reveal key={c.title} delay={i * 90}>
                  <div className="glass group h-full rounded-2xl p-6 sm:p-7 hover:border-white/20 transition-colors">
                    <div
                      className={`mb-6 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${c.accent} shadow-[0_6px_24px_-6px_rgba(90,60,220,0.7)]`}
                    >
                      <span className="h-4 w-4 rounded-[5px] bg-white/90" />
                    </div>
                    <p className="text-xs font-mono text-white/40 mb-2">{c.tag}</p>
                    <h3 className="text-xl font-semibold tracking-tight">{c.title}</h3>
                    <p className="mt-3 text-sm text-white/55 leading-relaxed">{c.body}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {c.points.map((p) => (
                        <li
                          key={p}
                          className="rounded-full border border-line px-2.5 py-1 text-xs text-white/60"
                        >
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ------------------------------ WORK ------------------------------ */}
        <section id="work" className="relative px-5 py-28 sm:py-36">
          <div className="mx-auto max-w-6xl">
            <Reveal className="flex items-end justify-between gap-6 flex-wrap">
              <div>
                <p className="text-sm font-mono text-purple-glow/80 mb-3">{"// selected work"}</p>
                <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight">
                  Things I&apos;ve <span className="text-gradient">built</span>
                </h2>
              </div>
              <p className="text-white/45 text-sm max-w-xs">
                A few recent projects spanning design, pipelines, and data.
              </p>
            </Reveal>

            <div className="mt-14 grid gap-5 sm:grid-cols-2">
              {WORK.map((w, i) => {
                const card = (
                  <article className="glass group relative h-full overflow-hidden rounded-2xl p-6 sm:p-8 hover:border-white/20 transition-colors">
                    <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gradient-to-br from-blue/30 to-purple/30 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                    <div className="relative">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono text-white/40">{w.kind}</span>
                        {!w.comingSoon && (
                          <span className="text-white/30 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">
                            ↗
                          </span>
                        )}
                      </div>
                      <h3 className="mt-4 text-2xl font-semibold tracking-tight">{w.name}</h3>
                      <p className="mt-2 text-sm text-white/55 leading-relaxed">{w.desc}</p>
                      <div className="mt-6 flex flex-wrap gap-2">
                        {w.tags.map((t) => (
                          <span
                            key={t}
                            className="rounded-full border border-line px-2.5 py-1 text-xs text-white/55"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                );

                return (
                  <Reveal key={w.slug} delay={(i % 2) * 90}>
                    {w.comingSoon ? (
                      <div className="opacity-50">{card}</div>
                    ) : (
                      <Link href={`/work/${w.slug}`}>{card}</Link>
                    )}
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* ---------------------------- PROCESS ----------------------------- */}
        <section id="process" className="relative px-5 py-28 sm:py-36">
          <div className="mx-auto max-w-6xl">
            <Reveal className="max-w-2xl">
              <p className="text-sm font-mono text-purple-glow/80 mb-3">{"// how I work"}</p>
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight">
                From idea to <span className="text-gradient">running system</span>
              </h2>
            </Reveal>

            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS.map((s, i) => (
                <Reveal key={s.n} delay={i * 80}>
                  <div className="glass h-full rounded-2xl p-6">
                    <div className="text-3xl font-semibold text-gradient">{s.n}</div>
                    <h3 className="mt-4 text-lg font-semibold">{s.t}</h3>
                    <p className="mt-2 text-sm text-white/55 leading-relaxed">{s.d}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------------------- CONTACT ----------------------------- */}
        <section id="contact" className="relative px-5 py-28 sm:py-40">
          <div className="mx-auto max-w-4xl">
            <Reveal>
              <div className="glass relative overflow-hidden rounded-3xl px-6 py-16 sm:px-14 sm:py-20 text-center">
                <div className="absolute inset-0 -z-[1] bg-[radial-gradient(60%_80%_at_50%_0%,rgba(123,59,255,0.22),transparent_70%)]" />
                <p className="text-sm font-mono text-purple-glow/80 mb-4">{"// let's build"}</p>
                <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-tight">
                  Have something <span className="text-gradient">ambitious</span> in mind?
                </h2>
                <p className="mx-auto mt-5 max-w-lg text-white/55 text-lg">
                  Whether it&apos;s a bold interface, a data pipeline, or the whole
                  thing end to end — let&apos;s talk about it.
                </p>
                <ContactSlot />
              </div>
            </Reveal>
          </div>
        </section>

        {/* ----------------------------- FOOTER ----------------------------- */}
        <footer className="relative border-t border-line px-5 py-10">
          <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/40">
            <span>© {new Date().getFullYear()} Nyx Nova. Designed & built end to end.</span>
            <div className="flex items-center gap-5">
              <a href="#work" className="hover:text-white/80 transition-colors">Work</a>
              <a href="#capabilities" className="hover:text-white/80 transition-colors">Capabilities</a>
              <a
                href="https://github.com/katalin-pazmany"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white/80 transition-colors"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/katalin-pazmany"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white/80 transition-colors"
              >
                LinkedIn
              </a>
              <a href="mailto:pkati2915@gmail.com" className="hover:text-white/80 transition-colors">Email</a>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}

// Placeholder swapped for the real <ContactForm /> in Task 6, once the
// component exists — kept as a named slot here so this task's file is
// syntactically complete and buildable on its own.
function ContactSlot() {
  return (
    <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
      <a
        href="mailto:pkati2915@gmail.com"
        className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue to-purple px-7 py-3.5 text-sm font-medium text-white shadow-[0_8px_40px_-8px_rgba(90,60,220,0.7)] hover:shadow-[0_10px_50px_-6px_rgba(120,80,255,0.85)] transition-all"
      >
        Start a conversation →
      </a>
      <a
        href="mailto:pkati2915@gmail.com"
        className="pill rounded-full px-6 py-3.5 text-sm font-medium text-white/75 hover:text-white transition-colors"
      >
        pkati2915@gmail.com
      </a>
    </div>
  );
}

function Marquee() {
  const items = [
    "Next.js", "React", "TypeScript", "Three.js", "Postgres", "Python",
    "ETL / ELT", "WebGL", "Tailwind", "Framer Motion", "SQL", "Streaming",
    "Design Systems", "APIs",
  ];
  const row = [...items, ...items];
  return (
    <div className="marquee flex w-max gap-10 whitespace-nowrap text-sm tracking-wide text-white/30">
      {row.map((t, i) => (
        <span key={i} className="flex shrink-0 items-center gap-10">
          {t}
          <span className="text-purple-glow/40">◆</span>
        </span>
      ))}
    </div>
  );
}
```

Note: `ContactSlot` is a deliberate temporary stand-in so this task compiles and is independently testable before `ContactForm` exists (Task 6 replaces it). This is not a placeholder in the "TBD" sense — it's fully working `mailto:` markup identical to what was there before, just renamed and factored out so Task 6's diff is a clean swap.

- [ ] **Step 2: Verify build**

Run: `npm run build`

Expected: build succeeds with no type errors.

- [ ] **Step 3: Manual check in dev server**

Run: `npm run dev`, then open `http://localhost:3000`.

Expected:
- Hero renders as before.
- New "About" section appears between Hero and the tech-stack Marquee, with the approved bio text and GitHub/LinkedIn pill links that open in a new tab.
- Work section shows 4 cards: Jeromos Egyesület, BLAYA Kutyapanzió, RetfenyMozi, and a dimmed "Coming soon" card. The first 3 are clickable (cursor becomes a pointer, hover glow still works) — clicking one navigates to `/work/{slug}` and 404s for now (case study route not built until Task 7 — that's expected at this point).
- The Coming soon card is not a link (no navigation on click) and appears visually dimmed (`opacity-50`).
- Process section no longer shows the "40+ / 6yrs / 10M+ / ∞" stats row.
- Footer shows Work, Capabilities, GitHub, LinkedIn, Email links.

Stop the dev server (Ctrl+C) once confirmed.

- [ ] **Step 4: Commit**

```bash
git add src/app/page.tsx
git commit -m "Rewrite homepage: real Work content, About section, remove fabricated stats"
```

---

### Task 4: Add "About" to nav links and scrollspy

**Files:**
- Modify: `src/components/Nav.tsx:5-14`

**Interfaces:**
- Consumes: none new.
- Produces: no new exports; internal `LINKS`/`SECTIONS` arrays gain an `"about"` entry between `"top"` and `"capabilities"`.

- [ ] **Step 1: Update the `LINKS` and `SECTIONS` arrays**

In `src/components/Nav.tsx`, replace:

```tsx
const LINKS = [
  { href: "#top", label: "Home" },
  { href: "#capabilities", label: "Capabilities" },
  { href: "#work", label: "Work" },
  { href: "#process", label: "Process" },
  { href: "#contact", label: "Contact" },
];

// Sections tracked for the active-link indicator (top→bottom order).
const SECTIONS = ["top", "capabilities", "work", "process", "contact"];
```

with:

```tsx
const LINKS = [
  { href: "#top", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#capabilities", label: "Capabilities" },
  { href: "#work", label: "Work" },
  { href: "#process", label: "Process" },
  { href: "#contact", label: "Contact" },
];

// Sections tracked for the active-link indicator (top→bottom order).
const SECTIONS = ["top", "about", "capabilities", "work", "process", "contact"];
```

- [ ] **Step 2: Verify build**

Run: `npm run build`

Expected: succeeds.

- [ ] **Step 3: Manual check**

Run: `npm run dev`, open `http://localhost:3000`. Confirm the nav bar (desktop width, `md:` breakpoint or wider) now shows "About" between "Home" and "Capabilities", and that scrolling past the About section highlights it as active in the nav.

- [ ] **Step 4: Commit**

```bash
git add src/components/Nav.tsx
git commit -m "Add About to nav links and scrollspy"
```

---

### Task 5: Contact API route

**Files:**
- Create: `src/app/api/contact/route.ts`

**Interfaces:**
- Consumes: `resend` from `@/lib/resend-client` (Task 1).
- Produces: `POST /api/contact` — accepts JSON `{ name: string, email: string, message: string }`, returns `200 { ok: true }` on success, `400 { error: string }` on invalid input, `500 { error: string }` on send failure.

- [ ] **Step 1: Create the route**

```ts
import { NextResponse } from "next/server";
import { resend } from "@/lib/resend-client";

const TO_EMAIL = "pkati2915@gmail.com";
const FROM_EMAIL = "Nyx Nova <onboarding@resend.dev>";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type ContactPayload = {
  name: string;
  email: string;
  message: string;
};

function isValidPayload(body: unknown): body is ContactPayload {
  if (typeof body !== "object" || body === null) return false;
  const { name, email, message } = body as Record<string, unknown>;
  return (
    typeof name === "string" &&
    name.trim().length > 0 &&
    typeof email === "string" &&
    EMAIL_RE.test(email) &&
    typeof message === "string" &&
    message.trim().length > 0
  );
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  if (!isValidPayload(body)) {
    return NextResponse.json(
      { error: "Please fill in every field with a valid email." },
      { status: 400 }
    );
  }

  try {
    await resend.emails.send({
      from: FROM_EMAIL,
      to: TO_EMAIL,
      replyTo: body.email,
      subject: `New message from ${body.name} via Nyx Nova`,
      text: `From: ${body.name} <${body.email}>\n\n${body.message}`,
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to send. Please try again or email directly." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true });
}
```

- [ ] **Step 2: Verify build succeeds without `RESEND_API_KEY` set**

Run: `npm run build`

Expected: succeeds. This is the proof that the lazy-client Proxy from Task 1 works — if `resend-client.ts` constructed `Resend` eagerly, this build would fail here since no API key is configured in this environment.

- [ ] **Step 3: Manual check — invalid payload**

Run: `npm run dev`, then in another terminal:

```bash
curl -i -X POST http://localhost:3000/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"","email":"not-an-email","message":""}'
```

Expected: `HTTP/1.1 400`, JSON body `{"error":"Please fill in every field with a valid email."}`.

- [ ] **Step 4: Manual check — valid payload without an API key configured**

```bash
curl -i -X POST http://localhost:3000/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","message":"Hello"}'
```

Expected: `HTTP/1.1 500` (since no `RESEND_API_KEY` is set in this environment yet), JSON body `{"error":"Failed to send. Please try again or email directly."}`. This confirms the route fails gracefully (no server crash, no 500 stack trace leaking) rather than fails at build/startup time.

Stop the dev server (Ctrl+C).

- [ ] **Step 5: Commit**

```bash
git add src/app/api/contact/route.ts
git commit -m "Add contact form API route backed by Resend"
```

---

### Task 6: Contact form component, wired into the homepage

**Files:**
- Create: `src/components/ContactForm.tsx`
- Modify: `src/app/page.tsx` (swap `<ContactSlot />` for `<ContactForm />`, delete the now-unused `ContactSlot` function)

**Interfaces:**
- Consumes: `POST /api/contact` (Task 5).
- Produces: default export `ContactForm` — a `"use client"` component with no props, rendered in the Contact section.

- [ ] **Step 1: Create `src/components/ContactForm.tsx`**

```tsx
"use client";

import { useState, type FormEvent } from "react";

type Status = "idle" | "loading" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    setStatus("loading");
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      if (!res.ok) {
        const body = (await res.json().catch(() => null)) as { error?: string } | null;
        throw new Error(body?.error ?? "Something went wrong. Please try again.");
      }

      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  if (status === "success") {
    return <p className="mt-9 text-white/70">Thanks — I&apos;ll get back to you soon.</p>;
  }

  return (
    <div className="mt-9">
      <form onSubmit={handleSubmit} className="mx-auto flex max-w-md flex-col gap-3 text-left">
        <input
          name="name"
          placeholder="Name"
          required
          className="pill rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none focus:border-purple-glow/50"
        />
        <input
          name="email"
          type="email"
          placeholder="Email"
          required
          className="pill rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none focus:border-purple-glow/50"
        />
        <textarea
          name="message"
          placeholder="What are you building?"
          rows={4}
          required
          className="pill rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none focus:border-purple-glow/50"
        />
        {status === "error" && <p className="text-sm text-red-300">{error}</p>}
        <button
          type="submit"
          disabled={status === "loading"}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue to-purple px-7 py-3.5 text-sm font-medium text-white shadow-[0_8px_40px_-8px_rgba(90,60,220,0.7)] hover:shadow-[0_10px_50px_-6px_rgba(120,80,255,0.85)] transition-all disabled:opacity-60"
        >
          {status === "loading" ? "Sending…" : "Send message"}
        </button>
      </form>
      <a
        href="mailto:pkati2915@gmail.com"
        className="mt-4 inline-block text-sm text-white/50 hover:text-white/80 transition-colors"
      >
        or email me directly at pkati2915@gmail.com
      </a>
    </div>
  );
}
```

- [ ] **Step 2: Wire it into `src/app/page.tsx`**

Add the import:

```tsx
import ContactForm from "@/components/ContactForm";
```

Replace `<ContactSlot />` (inside the Contact section) with `<ContactForm />`, and delete the entire `ContactSlot` function (the one added in Task 3 as a temporary stand-in).

- [ ] **Step 3: Verify build**

Run: `npm run build`

Expected: succeeds.

- [ ] **Step 4: Manual check in dev server**

Run: `npm run dev`, open `http://localhost:3000#contact`.

Expected:
- Submitting the form with an empty field shows the browser's native "please fill out this field" validation (from the `required` attributes) and does not call the API.
- Submitting with all fields filled shows "Sending…" on the button, then (since no `RESEND_API_KEY` is configured in this environment) an error message "Failed to send. Please try again or email directly." — this is the expected/correct behavior until Katalin adds a real API key in Vercel.
- The "or email me directly" mailto link is present and works.

Stop the dev server (Ctrl+C).

- [ ] **Step 5: Commit**

```bash
git add src/components/ContactForm.tsx src/app/page.tsx
git commit -m "Wire real contact form into the Contact section"
```

---

### Task 7: Case study pages

**Files:**
- Create: `src/app/work/[slug]/page.tsx`

**Interfaces:**
- Consumes: `WORK` from `@/lib/content` (Task 2).
- Produces: static routes `/work/jeromos`, `/work/blaya`, `/work/retfenymozi` (via `generateStaticParams`); any other slug (including `/work/coming-soon`) 404s via `notFound()`.

- [ ] **Step 1: Create `src/app/work/[slug]/page.tsx`**

```tsx
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import ParticleField from "@/components/ParticleField";
import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import { WORK } from "@/lib/content";

type Params = { slug: string };

function findWork(slug: string) {
  return WORK.find((w) => w.slug === slug && !w.comingSoon);
}

export function generateStaticParams() {
  return WORK.filter((w) => !w.comingSoon).map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const work = findWork(slug);
  if (!work) return {};
  return { title: `${work.name} — Nyx Nova`, description: work.desc };
}

export default async function WorkCaseStudy({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const work = findWork(slug);
  if (!work) notFound();

  return (
    <>
      <ParticleField />
      <Nav />
      <main className="relative z-10 px-5 py-32">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <Link href="/#work" className="text-sm text-white/50 hover:text-white/80 transition-colors">
              ← Back to work
            </Link>

            <p className="mt-6 text-sm font-mono text-purple-glow/80">{work.tag}</p>
            <h1 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-tight">{work.name}</h1>
            <p className="mt-3 text-white/50">{work.kind}</p>

            <div className="mt-5 flex flex-wrap gap-2">
              {work.tags.map((t) => (
                <span key={t} className="rounded-full border border-line px-2.5 py-1 text-xs text-white/60">
                  {t}
                </span>
              ))}
            </div>

            <section className="mt-12">
              <h2 className="text-sm font-mono text-purple-glow/80 mb-3">{"// the brief"}</h2>
              <p className="text-white/70 text-lg leading-relaxed">{work.brief}</p>
            </section>

            <section className="mt-10">
              <h2 className="text-sm font-mono text-purple-glow/80 mb-3">{"// what I built"}</h2>
              <p className="text-white/70 text-lg leading-relaxed">{work.approach}</p>
            </section>

            <section className="mt-10 glass rounded-2xl p-8 text-center text-sm text-white/40">
              Screenshots coming soon.
            </section>

            <section className="mt-10">
              <h2 className="text-sm font-mono text-purple-glow/80 mb-3">{"// outcome"}</h2>
              <p className="text-white/70 text-lg leading-relaxed">{work.outcome}</p>
            </section>

            <div className="mt-12 flex flex-wrap gap-3">
              {work.href && (
                <a
                  href={work.href}
                  target="_blank"
                  rel="noreferrer"
                  className="pill inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-white/85 hover:text-white transition-colors"
                >
                  Visit live site ↗
                </a>
              )}
              {work.repoHref && (
                <a
                  href={work.repoHref}
                  target="_blank"
                  rel="noreferrer"
                  className="pill inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-white/85 hover:text-white transition-colors"
                >
                  View repo ↗
                </a>
              )}
            </div>
          </Reveal>
        </div>
      </main>
    </>
  );
}
```

- [ ] **Step 2: Verify build**

Run: `npm run build`

Expected: succeeds, and the build output lists `/work/jeromos`, `/work/blaya`, `/work/retfenymozi` as prerendered (static) routes.

- [ ] **Step 3: Manual check in dev server**

Run: `npm run dev`.

- Visit `http://localhost:3000/work/jeromos`, `/work/blaya`, `/work/retfenymozi` — each renders the case study layout with the correct name, tags, brief/approach/outcome copy, and working "Visit live site" + "View repo" links (both open in a new tab).
- Visit `http://localhost:3000/work/coming-soon` and `http://localhost:3000/work/does-not-exist` — both should render Next.js's 404 page.
- Back on `http://localhost:3000/#work`, click each of the 3 real cards and confirm they now navigate to the correct case study page instead of 404ing (this closes the loop from Task 3's expected-404 note).

Stop the dev server (Ctrl+C).

- [ ] **Step 4: Commit**

```bash
git add src/app/work
git commit -m "Add case study pages for real Work projects"
```

---

### Task 8: Final verification and delivery

**Files:** none (verification + git/GitHub operations only).

- [ ] **Step 1: Full lint + build pass**

Run: `npm run lint`

Expected: exactly 2 errors, both pre-existing and out of scope for this plan — `ParticleField.tsx:65` (`react-hooks/set-state-in-effect`) and `MorphParticles.tsx:120` (`prefer-const`) (see Global Constraints). If any error appears in a file this plan created or modified (`page.tsx`, `Nav.tsx`, `About` markup, `ContactForm.tsx`, `content.ts`, `api/contact/route.ts`, `work/[slug]/page.tsx`, `resend-client.ts`), that's a regression introduced by this plan — fix it before continuing.

Run: `npm run build`

Expected: succeeds; static routes list includes `/`, `/work/jeromos`, `/work/blaya`, `/work/retfenymozi`, and `/api/contact`.

- [ ] **Step 2: Full manual smoke test**

Run: `npm run dev`, open `http://localhost:3000`, and walk the whole page top to bottom:

- Nav shows Home / About / Capabilities / Work / Process / Contact, scrollspy highlights each as you scroll past it.
- Hero unchanged.
- About section shows the approved bio copy and working GitHub/LinkedIn links.
- Marquee ticker unchanged.
- Capabilities unchanged (4 cards).
- Work section: 3 real linked cards + 1 dimmed non-linked "Coming soon" card; clicking each real card opens its case study page; no fabricated stats row anywhere.
- Process: 4 steps, no stats row underneath.
- Contact: form renders, client-side `required` validation blocks empty submits, a full valid submit shows the expected error (no `RESEND_API_KEY` in this environment) rather than crashing, mailto fallback link works.
- Footer: Work / Capabilities / GitHub / LinkedIn / Email links all present and correct.

Stop the dev server (Ctrl+C).

- [ ] **Step 3: Push a branch and open a PR (per the spec's Delivery section)**

```bash
git checkout -b content-relaunch-phase-1
git push -u origin content-relaunch-phase-1
gh pr create --title "Phase 1: real content, About section, contact form" --body "$(cat <<'EOF'
## Summary
- Replace placeholder Work projects with 3 real ones (Jeromos Egyesület, BLAYA Kutyapanzió, RetfenyMozi) plus a "coming soon" slot, each with its own case study page at /work/[slug]
- Add an About section with real bio copy and GitHub/LinkedIn links
- Replace mailto-only contact CTA with a real form backed by a Resend API route
- Remove the fabricated stats row ("40+ Projects shipped" etc.)

## Follow-ups (not in this PR)
- Screenshots for case study pages
- RESEND_API_KEY needs to be created (Resend account) and added as a Vercel env var before the contact form can actually send mail
- Phase 2 (SEO/OG, accessibility, performance, analytics) and Phase 3 (visual/UX polish) are separate follow-up passes

See docs/superpowers/specs/2026-08-02-content-relaunch-design.md for the full design.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
EOF
)"
```

Report the PR URL back to Katalin. Do not merge it — she reviews and merges herself.

- [ ] **Step 4: Confirm to the user**

Tell Katalin: the PR is open, what's in it, and that the contact form won't actually send email until she creates a Resend account and adds `RESEND_API_KEY` to the Vercel project's environment variables (Production + Preview).
