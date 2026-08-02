# Process Section: Scroll-Driven Digit Sequence

## Context

The particle field (`ParticleField` → `MorphParticles`, Three.js/`@react-three/fiber`) already morphs through 5 shapes tied to scroll position: `ring` (hero) → `sphere` (capabilities) → `galaxy` (work) → `torusKnot` (process) → `galaxyOpen` (contact). The mapping is a flat fraction of *total document scroll height* split into even quarters (`useScrollProgress` returns `scrollTop/max`; `MorphParticles` does `scaled = progress * (shapes.length - 1)`), not tied to actual section boundaries. This already drifts from the intended section alignment — it predates the About section added in Phase 1, which shifted every section's real scroll position without the shape mapping knowing.

The Process ("how I work") section currently shows all 4 steps (Discover/Design/Build/Scale) together in a static `lg:grid-cols-4` grid with a quick fade-in — there's no scroll-scoped sequencing.

## Goals

1. Replace the `torusKnot` particle shape with a 4-step sequence of particle-formed digits ("1", "2", "3", "4") that morph one into the next as the user scrolls through the Process section.
2. Restructure the Process section into a scroll-driven sequence: a pinned panel showing one step at a time (big number, title, description, progress dots), advancing as the matching digit forms in the particle field behind it.
3. Fix the underlying shape-to-scroll mapping to be anchored to real section positions (not flat page-scroll quarters), so shape transitions land where they're supposed to — this is required infrastructure for goal 1 to work reliably, and incidentally fixes the pre-existing drift for the other shapes too.

## Non-goals

- No changes to any other section's content or the shapes themselves (ring/sphere/galaxy/galaxyOpen keep their current look).
- No new npm dependencies. `framer-motion` is already installed (`^12.43.0`) but currently unused anywhere in the codebase — this is the first thing that will use it, for the step-panel crossfade.
- Not attempting pixel-perfect WebGL visual verification — see "Verification limits" below.

## Design

### 1. Anchor-based scroll progress (replaces `useScrollProgress`)

New hook `src/lib/useSceneProgress.ts` returns a `RefObject<number>` holding a continuous **shape-index float** (not a 0..1 fraction) over the flattened shape list:

```
index: 0        1        2        3      4      5      6        7
shape: ring → sphere → galaxy → digit1→digit2→digit3→digit4 → galaxyOpen
anchor:      #capabilities #work  #process (subdivided into 4 equal bands) #contact
```

Mechanics:
- On mount and on `resize`, measure `offsetTop` (via `getBoundingClientRect().top + window.scrollY`) for `#top`, `#capabilities`, `#work`, `#process`, `#contact`.
- On `scroll` (passive listener, same pattern as the existing hook and `Nav.tsx`), compute `window.scrollY`, find which pair of anchors it falls between, and linearly map to the corresponding shape-index range:
  - `top`→`capabilities` maps to index range `[0, 1]`
  - `capabilities`→`work` maps to `[1, 2]`
  - `work`→`process` maps to `[2, 3]`
  - `process`→`contact` maps to `[3, 6]`, further split into three equal sub-bands for `[3,4]`, `[4,5]`, `[5,6]` (digit1→digit2→digit3→digit4)
  - past `contact` maps to `[6, 7]`
- Clamp to `[0, 7]`.
- `MorphParticles`'s existing `useFrame` loop changes by exactly one line: `scaled = progress.current` directly (already clamped by the hook), replacing `scaled = Math.min(segments - 1e-4, Math.max(0, p * segments))`. The rest of the per-particle interpolation/stagger/swirl/hot-core math is untouched.

Shared tiny helper `getElementTop(id: string): number` (returns 0 if not found) used by both this hook and the Process-step hook below, to avoid duplicating the boundary-lookup logic.

### 2. Digit shapes (`shapes.ts`)

`torusKnot` is deleted (fully unused after this change — confirmed no other references).

**Revised approach (better than the canvas-rasterization idea originally sketched here):** every other shape generator in `shapes.ts` is pure parametric math with zero DOM/canvas dependency — that's what makes the file standalone-testable and consistent. Rasterizing text to an offscreen canvas would be the first DOM dependency in this file and can't be sanity-checked outside a browser. Instead, digits are drawn as **7-segment-display glyphs**: each digit is a small set of straight line segments (the same on/off segment encoding a calculator display uses), and particles are sampled along those segments — pure vector math, fully testable with a plain Node script, and visually it fits the site's futuristic aesthetic well (glowing LED-style numerals).

```ts
// Segment endpoints in a local unit box: x in [0,1], y in [0,2].
//     f┃   ┃b
//      ┗a━┛  (top)
//     e┃ g ┃c
//      ┗d━┛  (bottom)
const SEG: Record<string, [number, number, number, number]> = {
  a: [0.15, 2.0, 0.85, 2.0],
  b: [0.85, 2.0, 0.85, 1.05],
  c: [0.85, 0.95, 0.85, 0.0],
  d: [0.15, 0.0, 0.85, 0.0],
  e: [0.15, 0.95, 0.15, 0.0],
  f: [0.15, 2.0, 0.15, 1.05],
  g: [0.15, 1.0, 0.85, 1.0],
};
const DIGIT_SEGMENTS: Record<"1" | "2" | "3" | "4", (keyof typeof SEG)[]> = {
  "1": ["b", "c"],
  "2": ["a", "b", "g", "e", "d"],
  "3": ["a", "b", "g", "c", "d"],
  "4": ["f", "g", "b", "c"],
};

function digitShape(digit: "1" | "2" | "3" | "4", seed: number): ShapeFn {
  return (count) => {
    const out = new Float32Array(count * 3);
    const rand = rng(seed);
    const segs = DIGIT_SEGMENTS[digit].map((k) => SEG[k]);
    const lens = segs.map(([x0, y0, x1, y1]) => Math.hypot(x1 - x0, y1 - y0));
    const total = lens.reduce((a, b) => a + b, 0);
    const S = 1.6; // final scale: local box height 2 -> world height ~3.2
    const THICK = 0.06; // jitter for glow thickness/volume
    for (let i = 0; i < count; i++) {
      // Pick a segment weighted by length, then a random point along it.
      let u = rand() * total;
      let si = 0;
      while (si < segs.length - 1 && u > lens[si]) { u -= lens[si]; si++; }
      const [x0, y0, x1, y1] = segs[si];
      const t = lens[si] > 0 ? u / lens[si] : 0.5;
      const lx = x0 + (x1 - x0) * t - 0.5; // center box horizontally
      const ly = y0 + (y1 - y0) * t - 1.0; // center box vertically
      out[i * 3] = lx * S + (rand() - 0.5) * THICK;
      out[i * 3 + 1] = ly * S + (rand() - 0.5) * THICK;
      out[i * 3 + 2] = (rand() - 0.5) * THICK * 2;
    }
    return out;
  };
}

export const digitOne = digitShape("1", 401);
export const digitTwo = digitShape("2", 402);
export const digitThree = digitShape("3", 403);
export const digitFour = digitShape("4", 404);
```

`SHAPES`, `SPIN`, `TILT`, `HOT` arrays updated to the 8-entry list above; digits get `SPIN=0`, `TILT=0`, `HOT=0` (cool, flat, legible — no spin/tilt/hot-flash, those are reserved for the galaxy shapes).

Exact constants (`S`, `THICK`, segment coordinates) are tunable — they'll be checked with a standalone script (point count sanity, bounding box, no NaNs) before wiring into the app, and are the most likely thing to need a follow-up tweak once you can see it live.

### 3. Process section restructure (`page.tsx` + new `ProcessSequence.tsx`)

New client component `src/components/ProcessSequence.tsx`:
- Renders the tall scroll container: `<section id="process"><div style={{height: "400vh"}}><div className="sticky top-0 ...">...</div></div></section>` (400vh = 4 steps × 100vh).
- Uses a small internal hook (`src/lib/useProcessStep.ts`, using the same `getElementTop` helper) to compute `{ activeIndex: 0-3 }` from `(scrollY - processTop) / (processBottom - processTop)`, bucketed into 4.
- Renders the current step's number/title/description plus a 4-dot progress indicator, using `framer-motion`'s `AnimatePresence` (`mode="wait"`) keyed on `activeIndex` for a clean crossfade between steps — this is the first use of the already-installed `framer-motion` dependency.
- The `// how I work` label and heading (`From idea to running system`) stay as static content above the sticky panel, not part of the per-step crossfade.

`page.tsx` replaces the current Process `<section>` block with `<ProcessSequence />`.

### Verification limits

I cannot visually verify WebGL canvas output in this environment (no browser/screenshot tooling). What I *can* verify before asking for review:
- The digit segment math produces the right point count, a bounding box matching the intended digit shape, and no NaNs (checkable via a small standalone Node script that runs the actual `digitShape` function, before wiring it into the app).
- `npm run build` / `tsc` / `npm run lint` pass.
- The anchor/progress math is checkable via unit-style reasoning and console-logged values during a manual dev-server pass (curl can't observe this — it's client-side WebGL/scroll behavior).

Given this, expect to check the deployed preview yourself and give feedback (digit legibility, transition timing, step-trigger points) — this will likely take at least one iteration round after the first pass.

## Testing

`npm run build` and `npm run lint` must pass with no new errors beyond the 2 known pre-existing/out-of-scope ones. Standalone script verification of digit point clouds (point count, bounding box) before wiring into the app. Manual dev-server check of scroll behavior via console-logged progress values (can't be curl-verified, this is inherently a live-browser feature).
