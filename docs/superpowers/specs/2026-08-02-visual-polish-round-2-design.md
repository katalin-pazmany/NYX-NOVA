# Visual Polish Round 2 — About Card, Capabilities Redesign, Nav Wordmark

## Context

Post-launch feedback on the merged Phase 1 relaunch (PR #1):
1. The About section has no `.glass` card background, unlike every other section (Capabilities, Work, Process, Contact) — it looks visually inconsistent, and the GitHub/LinkedIn pill buttons are low-contrast against the bare page background as a result.
2. The Capabilities ("what I do") cards use a placeholder icon (a plain white rounded square) instead of a real icon per category.
3. The Capabilities categories themselves are generic tech-skill buckets (Web Design, AI Engineering, Data Science, Automation & Systems) rather than a precise description of how Katalin actually works with a business — mapping the business, building the systems, brand, automations, and the interface.
4. (Already fixed, ungated) The nav wordmark's "nova" was tinted purple; changed to plain white to match "nyx".

## Goals

1. Wrap the About section content in the same `.glass` card treatment used elsewhere, fixing both the visual inconsistency and the button-contrast issue.
2. Replace the Capabilities section's 4 generic categories with 6 categories that describe the actual end-to-end engagement, each with a real hand-drawn line icon (no new icon-library dependency — matches the existing hand-authored inline-SVG logo in `Nav.tsx`).
3. Adjust the Capabilities grid from `4 + 2 leftover` to a clean `3 × 2` grid.

## Non-goals

- No changes to Work, Process, Contact, or Hero sections.
- No changes to the case study pages.
- No new dependencies (icons are hand-drawn inline SVG, matching existing codebase conventions).

## Design

### About card

Wrap the existing `<Reveal>` content (unchanged copy, unchanged GitHub/LinkedIn buttons) in a `.glass rounded-3xl p-8 sm:p-12` container, matching the Contact section's card treatment but left-aligned (Contact's card is `text-center`; About stays left-aligned as it is today). No copy changes.

### Capabilities data (`src/lib/content.ts`)

Replace the 4-item `CAPABILITIES` array with 6 items. Approved copy:

1. **01 — Foundation: Business & Systems Mapping** — "Before anything gets designed or built, I map how the business actually works — the structure, the processes, the gaps — so what ships solves the real problem, not a guessed one." · Process mapping, Ops audit, Requirements, Systems architecture
2. **02 — Identity: Brand** — "Visual identity built to match how the business wants to be seen — logo, palette, voice, applied consistently everywhere it shows up." · Visual identity, Brand guidelines, Positioning, Voice & tone
3. **03 — Interface: Web Design & Interfaces** — "Futuristic, motion-rich interfaces built for real products — from layout to production React, with an obsession for detail and performance." · Design systems, Next.js · React, 3D & motion, Figma / Framer
4. **04 — Engineering: Systems & Backend** — "The infrastructure behind the interface — databases, APIs, and the pipelines that move data reliably and keep running without babysitting." · APIs & databases, Pipelines, Cloud infra, Integrations
5. **05 — Automation: Automation & Workflows** — "Manual busywork replaced with systems that run themselves — internal ops or customer-facing flows, wired up once and left alone." · Workflow automation, Integrations, Ops tooling, Scheduled jobs
6. **06 — Intelligence: AI Engineering & Data Science** — "LLM-powered products that actually ship, and the data work behind good decisions — agents, RAG, model integration, analysis, and visualization." · LLM apps, Agents & RAG, Analysis & ML, Data viz

Each item keeps its existing `accent` gradient field (cycled across the existing blue/purple gradient combinations already used) and gains a new `icon` field identifying which hand-drawn SVG to render.

### Icons

Six new minimal stroke-based SVG icons (24×24 viewBox, `stroke="currentColor"` so they inherit `text-white/90` like the current placeholder, ~1.5px stroke weight, rounded caps — matching the thin-line aesthetic already used in the codebase):
- Business & Systems Mapping: three connected nodes (simple org-chart glyph)
- Brand: a sparkle/star glyph
- Web Design & Interfaces: a browser-window glyph (rectangle + top bar)
- Systems & Backend: a stacked-cylinder database glyph
- Automation & Workflows: a gear glyph
- AI Engineering & Data Science: a chip/circuit glyph

Icons render inside the existing `h-11 w-11 rounded-xl bg-gradient-to-br ${accent}` badge container, replacing the current `<span className="h-4 w-4 rounded-[5px] bg-white/90" />` placeholder — same container, real icon.

### Grid

`grid-cols-1 sm:grid-cols-2 lg:grid-cols-3` (was `sm:grid-cols-2 lg:grid-cols-4`), giving a 3×2 layout on desktop instead of 4-then-2.

## Testing

`npm run build` and `npm run lint` must pass with no new errors beyond the 2 known pre-existing/out-of-scope ones. Manual check in dev server: About card renders with visible glass background and clearly legible GitHub/LinkedIn buttons; Capabilities section shows 6 cards in a 3×2 grid on desktop, each with a distinct icon and the new copy.
