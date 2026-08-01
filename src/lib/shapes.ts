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

// PROCESS — torus knot: systems that interlock.
export const torusKnot: ShapeFn = (count) => {
  const out = new Float32Array(count * 3);
  const rand = rng(53);
  const p = 2;
  const q = 3;
  const R = 2.0;
  for (let i = 0; i < count; i++) {
    const u = (i / count) * TAU;
    const r = 0.5 * (2 + Math.sin(q * u));
    const x = r * Math.cos(p * u);
    const y = r * Math.sin(p * u);
    const z = r * Math.cos(q * u);
    const j = 0.12;
    out[i * 3] = x * R + (rand() - 0.5) * j;
    out[i * 3 + 1] = y * R + (rand() - 0.5) * j;
    out[i * 3 + 2] = z * R + (rand() - 0.5) * j;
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

// Ordered list of shapes the field morphs through as you scroll, aligned to the
// page sections: hero, capabilities, work, process, contact.
export const SHAPES: ShapeFn[] = [ring, sphere, galaxy, torusKnot, galaxyOpen];

// Per-shape spin speed (radians/sec about the disk axis). The two galaxies
// rotate (contact turns the opposite way); every other shape just breathes.
export const SPIN: number[] = [0, 0, 0.35, 0, -0.24];

// Per-shape tilt (radians about X) so the galaxies read as perspective discs.
// The hero ring and sphere stay face-on so the ring frames the headline.
export const TILT: number[] = [0, 0, 1.15, 0, 1.15];

// Per-shape hot-core intensity (0..1): how strongly the dense center blooms
// warm/white. Only the galaxies get a bright core; the ring stays blue/purple.
export const HOT: number[] = [0, 0.35, 1, 0.3, 1];

// Precompute every shape's positions for a given particle count.
export function buildShapes(count: number): Float32Array[] {
  return SHAPES.map((fn) => fn(count));
}
