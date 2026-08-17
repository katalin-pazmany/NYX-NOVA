// Shape generators for the morphing particle field.
// Each returns a Float32Array of length count*3 (x, y, z), roughly centered
// on the origin and scaled to a comparable radius so morphs read cleanly.

export type ShapeFn = (count: number) => Float32Array;

const TAU = Math.PI * 2;
const GOLDEN = Math.PI * (3 - Math.sqrt(5)); // golden angle

// Deterministic pseudo-random so shapes are stable between renders.
function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

// HERO — the "energy ring": a large particle band that wraps around the
// headline, with wavy thickness like the reference image.
export const ring: ShapeFn = (count) => {
  const out = new Float32Array(count * 3);
  const rand = rng(11);
  const R = 4.6; // major radius — large enough to frame the hero text
  for (let i = 0; i < count; i++) {
    const a = (i / count) * TAU;
    // wavy tube radius, like the reference image's rippling ring
    const wave = 0.24 + 0.16 * Math.sin(a * 8) + 0.08 * Math.sin(a * 21);
    const tube = wave * (0.5 + rand());
    const phi = rand() * TAU;
    const rr = R + Math.cos(phi) * tube;
    out[i * 3] = Math.cos(a) * rr;
    out[i * 3 + 1] = Math.sin(a) * rr;
    out[i * 3 + 2] = Math.sin(phi) * tube + Math.sin(a * 12) * 0.18;
  }
  return out;
};

// CAPABILITIES — Fibonacci sphere: "the whole stack" as a globe of points.
export const sphere: ShapeFn = (count) => {
  const out = new Float32Array(count * 3);
  const R = 2.7;
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2; // 1 -> -1
    const r = Math.sqrt(1 - y * y);
    const theta = GOLDEN * i;
    out[i * 3] = Math.cos(theta) * r * R;
    out[i * 3 + 1] = y * R;
    out[i * 3 + 2] = Math.sin(theta) * r * R;
  }
  return out;
};

// Orbital-disk galaxy factory: a dense hot core, a few bright concentric orbit
// rings, and a hazy disk between them — a flat disk in the XY plane (the render
// loop tilts it into perspective and spins it). Used for WORK and CONTACT with
// different parameters so they read as two distinct galaxies.
type GalaxyOpts = {
  seed: number;
  maxR: number;
  rings: number[];
  coreFrac: number;
  ringFrac: number;
  thickness: number;
};
function makeGalaxy({ seed, maxR, rings, coreFrac, ringFrac, thickness }: GalaxyOpts): ShapeFn {
  return (count) => {
    const out = new Float32Array(count * 3);
    const rand = rng(seed);
    const coreN = Math.floor(count * coreFrac);
    const ringN = Math.floor(count * ringFrac);
    for (let i = 0; i < count; i++) {
      let r: number;
      let zt: number;
      if (i < coreN) {
        // hot dense core
        r = Math.pow(rand(), 0.5) * 0.42;
        zt = thickness * 1.5;
      } else if (i < coreN + ringN) {
        // bright, crisp concentric orbit rings
        const ring = rings[(i - coreN) % rings.length];
        r = ring + (rand() - 0.5) * 0.09;
        zt = thickness * 0.5;
      } else {
        // diffuse disk haze, denser toward the middle
        r = Math.pow(rand(), 0.7) * maxR;
        zt = thickness;
      }
      const a = rand() * TAU;
      const wob = 1 + Math.sin(a * 3) * 0.02; // faint non-circularity
      out[i * 3] = Math.cos(a) * r * wob;
      out[i * 3 + 1] = Math.sin(a) * r * wob;
      out[i * 3 + 2] = (rand() - 0.5) * zt;
    }
    return out;
  };
}

// WORK — compact orbital galaxy: a busy body of work in motion.
export const galaxy: ShapeFn = makeGalaxy({
  seed: 131,
  maxR: 3.0,
  rings: [1.3, 2.1, 2.8],
  coreFrac: 0.13,
  ringFrac: 0.5,
  thickness: 0.12,
});

// CONTACT — wider, more open orbital galaxy: an invitation to connect.
export const galaxyOpen: ShapeFn = makeGalaxy({
  seed: 197,
  maxR: 3.5,
  rings: [1.6, 2.6, 3.3],
  coreFrac: 0.11,
  ringFrac: 0.46,
  thickness: 0.14,
});

// PROCESS — soft typographic digits ("1"–"6"): each Process step forms its
// matching numeral as the user scrolls through that step. Sampled from a
// real rendered glyph (not a blocky 7-segment display) for a rounder, more
// legible shape, offset to one side so the cloud sits beside the step copy
// rather than directly behind it, with generous jitter for a hazy glow
// instead of a crisp line.
const DIGIT_OFFSET_X = 3.5; // shifts the numeral off to the right of center
const DIGIT_OFFSET_Y = -0.5; // nudges it down, clear of the heading above
const DIGIT_THICK = 0.34; // positional jitter — higher = more scattered/diffuse

type Digit = "1" | "2" | "3" | "4" | "5" | "6";

function sampleDigitPoints(digit: Digit): Float32Array {
  const W = 320;
  const H = 420;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d")!;
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = "#fff";
  if (digit === "1") {
    // A straight vertical bar reads as a capital "I", not a numeral — most
    // fonts' "1" has a flag/serif that reads as slanted once reduced to
    // scattered points, so the stem stays a plain bar, but a small angled
    // flag at the top-left and a wide foot at the bottom (asymmetric, unlike
    // an "I"'s two matching serifs) are drawn explicitly to keep it reading
    // as "1".
    const barW = 74;
    const top = 36;
    const bottom = H - 36;
    const left = W / 2 - barW / 2;
    ctx.fillRect(left, top, barW, bottom - top);
    // Flag: rises from partway down the stem up to its top-left corner.
    ctx.beginPath();
    ctx.moveTo(left, top + 60);
    ctx.lineTo(left, top);
    ctx.lineTo(left - 44, top + 46);
    ctx.closePath();
    ctx.fill();
    // Foot: a base wider than the stem, planted only at the bottom.
    const footW = barW * 2.1;
    ctx.fillRect(W / 2 - footW / 2, bottom - 26, footW, 26);
  } else {
    ctx.font = "700 340px system-ui, Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(digit, W / 2, H / 2 + 12);
  }
  const img = ctx.getImageData(0, 0, W, H).data;

  const xs: number[] = [];
  const ys: number[] = [];
  for (let y = 0; y < H; y += 2) {
    for (let x = 0; x < W; x += 2) {
      if (img[(y * W + x) * 4 + 3] > 80) {
        xs.push(x);
        ys.push(y);
      }
    }
  }
  const out = new Float32Array(xs.length * 2);
  for (let i = 0; i < xs.length; i++) {
    out[i * 2] = xs[i] - W / 2;
    out[i * 2 + 1] = -(ys[i] - H / 2); // flip: canvas y-down -> world y-up
  }
  return out;
}

// Sampling requires a canvas, so these are built lazily on first use in the
// browser rather than at module scope (which may run during SSR).
const digitPointCache = new Map<string, Float32Array>();
function getDigitPoints(digit: Digit): Float32Array {
  let pts = digitPointCache.get(digit);
  if (!pts) {
    pts = sampleDigitPoints(digit);
    digitPointCache.set(digit, pts);
  }
  return pts;
}

// "4" is a thinner, more open glyph (a diagonal + a crossbar, no closed loop)
// than the others, so the same jitter that reads as a soft glow elsewhere
// fills it in into a shapeless blob — tighten it specifically. "6" has a
// closed loop plus a tall ascending stroke, so it gets a touch more room too.
const DIGIT_THICK_MULT: Record<Digit, number> = {
  "1": 1,
  "2": 1,
  "3": 1,
  "4": 0.45,
  "5": 1,
  "6": 0.85,
};

function digitShape(digit: Digit, seed: number): ShapeFn {
  return (count) => {
    const out = new Float32Array(count * 3);
    const rand = rng(seed);
    const pts = getDigitPoints(digit);
    const nPts = pts.length / 2;
    const S = 2.2 / 210; // normalizes glyph height (~210px half-height) to a ~4.4-tall numeral
    const thick = DIGIT_THICK * DIGIT_THICK_MULT[digit];
    for (let i = 0; i < count; i++) {
      const pi = Math.floor(rand() * nPts);
      const px = pts[pi * 2];
      const py = pts[pi * 2 + 1];
      out[i * 3] = px * S + DIGIT_OFFSET_X + (rand() - 0.5) * thick;
      out[i * 3 + 1] = py * S + DIGIT_OFFSET_Y + (rand() - 0.5) * thick;
      out[i * 3 + 2] = (rand() - 0.5) * thick * 3;
    }
    return out;
  };
}

export const digitOne: ShapeFn = digitShape("1", 401);
export const digitTwo: ShapeFn = digitShape("2", 402);
export const digitThree: ShapeFn = digitShape("3", 403);
export const digitFour: ShapeFn = digitShape("4", 404);
export const digitFive: ShapeFn = digitShape("5", 405);
export const digitSix: ShapeFn = digitShape("6", 406);

// TESTIMONIALS — a torus: genuinely three-dimensional (real tube depth, not
// a flat glyph with a little jitter like the digits), tilted into
// perspective so that depth actually reads on screen. A closed, unbroken
// ring — voices connecting into one continuous loop.
const RING_OFFSET_Y = 1.9; // lifts the ring clear of the Contact card below it
export const testimonialRing: ShapeFn = (count) => {
  const out = new Float32Array(count * 3);
  const rand = rng(521);
  const R = 2.1; // ring radius
  const r = 0.7; // tube radius
  for (let i = 0; i < count; i++) {
    const u = rand() * TAU; // position around the main ring
    const v = rand() * TAU; // position around the tube cross-section
    const rr = R + r * Math.cos(v);
    out[i * 3] = Math.cos(u) * rr;
    out[i * 3 + 1] = Math.sin(u) * rr + RING_OFFSET_Y;
    out[i * 3 + 2] = r * Math.sin(v);
  }
  return out;
};

// CONTACT — a signal beacon: concentric rings radiating outward like a radar
// broadcast. Combined with the field's breathing, it reads as a pulse reaching
// out. A small dense core sits at the center.
export const beacon: ShapeFn = (count) => {
  const out = new Float32Array(count * 3);
  const rand = rng(157);
  const rings = 5;
  const rMin = 0.55;
  const rMax = 3.2;
  const radii: number[] = [];
  const cum: number[] = [];
  let total = 0;
  for (let k = 0; k < rings; k++) {
    const r = rMin + (rMax - rMin) * (k / (rings - 1));
    radii.push(r);
    total += r; // weight by radius so density is even across rings
    cum.push(total);
  }
  const coreCount = Math.floor(count * 0.07);
  for (let i = 0; i < count; i++) {
    if (i < coreCount) {
      // dense glowing core (small sphere)
      const a = rand() * TAU;
      const cr = Math.pow(rand(), 0.5) * 0.28;
      const cz = (rand() - 0.5) * 0.2;
      out[i * 3] = Math.cos(a) * cr;
      out[i * 3 + 1] = Math.sin(a) * cr;
      out[i * 3 + 2] = cz;
      continue;
    }
    // choose a ring weighted by circumference
    const u = rand() * total;
    let k = 0;
    while (k < rings - 1 && u > cum[k]) k++;
    const r = radii[k] + (rand() - 0.5) * 0.07; // thin ring
    const a = rand() * TAU;
    out[i * 3] = Math.cos(a) * r;
    out[i * 3 + 1] = Math.sin(a) * r;
    out[i * 3 + 2] = (rand() - 0.5) * 0.09;
  }
  return out;
};

// Ordered list of shapes the field morphs through as you scroll, aligned to
// the page sections: hero, worlds, work, process (subdivided into its own
// 6-digit sequence as each step is reached), testimonials, contact.
export const SHAPES: ShapeFn[] = [
  ring,
  sphere,
  galaxy,
  digitOne,
  digitTwo,
  digitThree,
  digitFour,
  digitFive,
  digitSix,
  testimonialRing,
  galaxyOpen,
];

// Per-shape spin speed (radians/sec about the disk axis). The galaxies and
// the testimonial ring rotate (contact turns the opposite way); every other
// shape just breathes.
export const SPIN: number[] = [0, 0, 0.35, 0, 0, 0, 0, 0, 0, 0.18, -0.24];

// Per-shape tilt (radians about X) so the galaxies and testimonial ring read
// as perspective discs. The hero ring, sphere, and digits stay face-on.
export const TILT: number[] = [0, 0, 1.15, 0, 0, 0, 0, 0, 0, 1.0, 1.15];

// Per-shape hot-core intensity (0..1): how strongly the dense center blooms
// warm/white. Only the galaxies get a bright core; digits and the
// testimonial ring (which has no center to speak of) stay cool/legible.
export const HOT: number[] = [0, 0.35, 1, 0, 0, 0, 0, 0, 0, 0, 1];

// Per-shape point-size multiplier. Digits render larger so their glow
// sprites overlap more and read as a soft, hazy numeral rather than a sharp
// pinpoint cluster.
export const SIZE: number[] = [1, 1, 1, 1.8, 1.8, 1.8, 1.3, 1.8, 1.5, 1.4, 1];

// Per-shape brightness multiplier (0..1). Digits dim down from full particle
// brightness so the numeral reads as a muted glow rather than blown-out white.
export const BRIGHT: number[] = [1, 1, 1, 0.55, 0.55, 0.55, 0.55, 0.55, 0.55, 1, 1];

// Precompute every shape's positions for a given particle count.
export function buildShapes(count: number): Float32Array[] {
  return SHAPES.map((fn) => fn(count));
}
