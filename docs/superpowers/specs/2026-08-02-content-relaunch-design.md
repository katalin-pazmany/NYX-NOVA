# Nyx Nova — Content & Structure Relaunch (Phase 1)

## Context

The site currently ships with fabricated placeholder content: four fictional
projects ("Aurora Analytics", "Helix Commerce", "Nebula CMS", "Pulse Grid"),
a stats row with invented numbers ("40+ Projects shipped", "6yrs", "10M+ Rows
moved/day"), no bio/about section, no social links, and a contact CTA that is
just `mailto:` links. The site is freelance/client-facing — its job is to
look credible to a potential client and make it easy for them to reach out.

This is Phase 1 of a larger relaunch. Two follow-up phases are intentionally
out of scope here:

- **Phase 2 — Technical foundation:** SEO/OG metadata, accessibility,
  performance, analytics, broader code cleanup.
- **Phase 3 — Visual/UX polish:** design refinement once real content is in
  place (polishing around placeholder content produces decisions that don't
  survive contact with real content).

## Goals

1. Replace fictional Work items with three real, shipped projects.
2. Add case study pages so each project gets more than a card's worth of detail.
3. Add an About section establishing who Katalin is and why a client should
   trust her.
4. Add real social/proof links (GitHub, LinkedIn).
5. Replace the `mailto:`-only contact CTA with a working contact form.
6. Remove the fabricated stats row — it undermines credibility once a client
   can see there are only 3 real projects listed.

## Non-goals

- No redesign of the Capabilities, Process, or Hero sections (content is not
  fabricated there, just generic — Phase 3 territory).
- No SEO/OG image work, no analytics wiring (Phase 2).
- No screenshots taken automatically — Katalin will supply image assets for
  the case study pages; until then, case study pages ship with a marked
  placeholder in place of the gallery.

## Content data model

Extract inline arrays out of `src/app/page.tsx` into `src/lib/content.ts`,
since `/work/[slug]` pages need the same project data as the homepage grid.

```ts
export type WorkItem = {
  slug: string;
  tag: string;          // "01 — Nonprofit"
  name: string;
  kind: string;         // short label shown on the card
  desc: string;         // card-length description
  tags: string[];
  href?: string;        // live site link; omitted for the "coming soon" card
  repoHref?: string;    // GitHub repo link; omitted for the "coming soon" card
  brief: string;        // case study: the problem
  approach: string;     // case study: what was built, how
  outcome: string;      // case study: result / impact
  comingSoon?: boolean;
};

export const WORK: WorkItem[] = [ /* ... */ ];
export const CAPABILITIES = [ /* moved as-is */ ];
export const PROCESS = [ /* moved as-is, STATS removed */ ];
```

### Work items

| slug | name | kind | tags | href | repoHref |
|---|---|---|---|---|---|
| `jeromos` | Jeromos Egyesület | Nonprofit · Full-stack | Next.js, TypeScript, Community | https://jeromos-one.vercel.app | https://github.com/katalin-pazmany/jeromos |
| `blaya` | BLAYA Kutyapanzió | Local business · Site + booking | HTML/PHP, Booking, Client site | https://blaya.hu | https://github.com/katalin-pazmany/Blaya |
| `retfenymozi` | RetfenyMozi | Local business · In progress | Next.js, Postgres, Stripe, CI/CD | https://reti-feny-cinema.vercel.app | https://github.com/katalin-pazmany/RetiFenyCinema |
| `coming-soon` | Coming soon | — | — | *(none, `comingSoon: true`)* | *(none)* |

Card copy:

- **Jeromos Egyesület** — "Adoption platform for a dog rescue in Baja, Hungary
  — dog listings and an adopter-matching tool built to get more dogs into
  homes."
- **BLAYA Kutyapanzió** — "Booking site for a family-run dog boarding kennel
  — gallery, inquiry flow, and full legal/compliance pages, live on its own
  domain."
- **RetfenyMozi** — "A single-screen cinema's booking system — listings,
  showtimes, Postgres-backed content, Stripe payments and email
  confirmations, full CI/CD pipeline."
- **Coming soon** — rendered as a visually dimmed 4th card, not a link:
  "Something new is in the works — check back soon."

Case study body copy (brief/approach/outcome) will be drafted per-project
during implementation from the summaries above; no further approval loop
needed unless Katalin wants to review wording per project.

## Routes & components

- `src/app/work/[slug]/page.tsx` — case study page. Layout: title + tags
  header → "The brief" → "What I built" → screenshot gallery (placeholder
  block if no images supplied yet) → "Outcome" → links to the live site and
  the GitHub repo (both external). `generateStaticParams` over `WORK`
  (excluding `comingSoon` entries) so unknown slugs 404 naturally.
- Homepage Work cards (`src/app/page.tsx`) become `<a href={`/work/${slug}`}>`
  wrapping the existing card markup; the coming-soon card stays a non-link
  `<div>`.
- `src/components/About.tsx` — new section, placed **Hero → About → Marquee →
  Capabilities → Work → Process → Contact** (the existing tech-stack Marquee
  ticker stays where it is, now acting as a divider between About and
  Capabilities). Renders the approved bio copy (below) plus GitHub/LinkedIn
  icon links.
- `src/components/ContactForm.tsx` — `"use client"` component: name, email,
  message fields, client-side required-field validation, submit →
  `POST /api/contact`, loading/success/error UI states. Rendered inside the
  existing Contact section, above the current `mailto:` link (which stays as
  a secondary "or email me directly" option).
- `src/app/api/contact/route.ts` — server route, validates the payload,
  sends via Resend (`onboarding@resend.dev` → `pkati2915@gmail.com`, since
  there's no custom domain to verify a sender against). Returns 400 on
  invalid input, 500 on Resend failure, 200 on success.
- Footer (`src/app/page.tsx`) gains GitHub + LinkedIn icon links alongside
  the existing text links.
- Process section's `STATS` block is deleted; the 4-step process grid stays.

## Approved bio copy (About section)

> I'm Katalin Pazmány. I bring a finance background to every engagement,
> which means I start by understanding the business case, not just the
> interface. I'm complementing that with a Data Science & AI degree at the
> University of Liverpool, giving me a technical grounding to match. I
> design and build end to end — interface, backend, and the systems that
> connect them — so there's no handoff gap between what's designed and what
> ships. Precision is non-negotiable for me — the kind of detail most people
> don't notice until it's missing. Recent work includes an adoption platform
> for a nonprofit dog rescue, a booking site for a family-run boarding
> kennel, and a ticketing system for a local cinema with live payments and a
> full CI/CD pipeline.

Social links: GitHub `https://github.com/katalin-pazmany`, LinkedIn
`https://www.linkedin.com/in/katalin-pazmany`.

## Contact form — external dependency

Sending real email requires a `RESEND_API_KEY`. Katalin needs to create a
free Resend account and add the key as a Vercel environment variable before
this goes live; this is a manual account-creation step that can't be done on
her behalf. Implementation will stub/guard so local dev and build don't fail
without the key (the route should fail gracefully at request time, not at
build time).

## Testing

- `npm run lint` and `npm run build` must pass.
- Manual check in dev: homepage Work cards link correctly to case study
  pages; case study pages render for all 3 real slugs and 404 for unknown
  slugs; contact form shows validation errors for empty fields and a
  success/error state on submit (mock the Resend call in dev if no API key
  is present yet).
- `prefers-reduced-motion` and existing `Reveal`/glass styling conventions
  are reused for new sections rather than introducing new patterns.

## Delivery

Implementation happens in a temporary local clone. Once complete and
verified (lint/build pass, manual check per the Testing section), the work
is pushed as a branch and opened as a PR against
`katalin-pazmany/NYX-NOVA` — not pushed directly to `main` — so Katalin can
review the diff before it merges.

## Known follow-ups (not this phase)

- Screenshots for case study pages (Katalin to supply).
- Resend API key + Vercel env var setup (Katalin to create account).
- SEO/OG metadata, analytics, accessibility, performance (Phase 2).
- Visual/UX polish pass once real content is live (Phase 3).
