"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { buildShapes, SPIN, TILT, HOT, SIZE, BRIGHT } from "@/lib/shapes";

type Props = {
  count: number;
  progress: React.RefObject<number>;
};

function smoothstep(t: number) {
  return t * t * (3 - 2 * t);
}

// Soft round glow sprite so each particle reads as a point of light.
function makeSprite() {
  const s = 64;
  const c = document.createElement("canvas");
  c.width = c.height = s;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  g.addColorStop(0, "rgba(255,255,255,0.9)");
  g.addColorStop(0.2, "rgba(230,232,255,0.75)");
  g.addColorStop(0.5, "rgba(160,168,255,0.32)");
  g.addColorStop(0.8, "rgba(120,130,255,0.1)");
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, s, s);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Warm hot-core color; dense additive stacking blows this out to white at the
// very center with a warm halo, like the reference image.
const HOT_R = 1.0;
const HOT_G = 0.72;
const HOT_B = 0.5;
const CORE_GLOW = 1.35; // planar radius within which the core blooms

// Transition drama: how the cloud behaves mid-morph between two shapes.
const STAGGER = 0.45; // fraction of the morph spread across particles (wave)
const SWIRL = 1.4; // radians of twist about the view axis at mid-transition
const SCATTER = 1.15; // how far particles fly out mid-transition
const FLASH = 0.5; // how much brighter/whiter particles glow mid-transition

const BASE_SIZE = 0.055;
const TAU = Math.PI * 2;

export default function MorphParticles({ count, progress }: Props) {
  const group = useRef<THREE.Group>(null); // handles tilt + breathing
  const points = useRef<THREE.Points>(null); // handles in-plane spin
  const material = useRef<THREE.PointsMaterial>(null); // handles per-shape size
  const spin = useRef(0); // accumulated disk rotation
  const sprite = useMemo(() => makeSprite(), []);

  // Precompute every target shape once.
  const shapes = useMemo(() => buildShapes(count), [count]);

  // Base per-particle color (static), a live color buffer (updated each frame
  // for the hot core), live positions, and per-particle drift phases.
  const { positions, baseColors, liveColors, phase } = useMemo(() => {
    const positions = new Float32Array(shapes[0]);
    const baseColors = new Float32Array(count * 3);
    const phase = new Float32Array(count);
    const blue = new THREE.Color("#2f5bff");
    const purple = new THREE.Color("#a56bff");
    const tmp = new THREE.Color();
    for (let i = 0; i < count; i++) {
      // Blend blue -> purple with some banding so both colors stay vivid.
      const mix = 0.5 + 0.5 * Math.sin(i * 0.15);
      tmp.copy(blue).lerp(purple, mix);
      baseColors[i * 3] = tmp.r;
      baseColors[i * 3 + 1] = tmp.g;
      baseColors[i * 3 + 2] = tmp.b;
      phase[i] = Math.random() * Math.PI * 2;
    }
    const liveColors = new Float32Array(baseColors);
    return { positions, baseColors, liveColors, phase };
  }, [count, shapes]);

  useFrame((state, delta) => {
    const obj = points.current;
    const grp = group.current;
    if (!obj || !grp) return;

    // progress is already a continuous shape-index float (0..shapes.length-1),
    // anchored to real section scroll positions — see useSceneProgress.
    const p = progress.current ?? 0;
    const segments = shapes.length - 1;
    const scaled = Math.min(segments - 1e-4, Math.max(0, p));
    const i0 = Math.floor(scaled);
    const i1 = Math.min(segments, i0 + 1);
    const t = smoothstep(scaled - i0);

    const a = shapes[i0];
    const b = shapes[i1];
    const posAttr = obj.geometry.attributes.position as THREE.BufferAttribute;
    const colAttr = obj.geometry.attributes.color as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;
    const col = colAttr.array as Float32Array;

    // Interpolated per-shape behaviors.
    const hot = HOT[i0] + (HOT[i1] - HOT[i0]) * t;
    const bright = BRIGHT[i0] + (BRIGHT[i1] - BRIGHT[i0]) * t;
    if (material.current) {
      const sizeMult = SIZE[i0] + (SIZE[i1] - SIZE[i0]) * t;
      material.current.size = BASE_SIZE * sizeMult;
    }
    // Any transition touching a digit shape (indices 3-8, "1"-"6") — into
    // the sequence, between digits, or out of it into the testimonial ring —
    // stays mostly in place instead of swirling around the scene origin.
    // The numerals sit well off-center, so the normal full-strength swirl
    // reads as the numeral flipping/spinning rather than a clean morph.
    const touchesDigit = (i0 >= 3 && i0 <= 8) || (i1 >= 3 && i1 <= 8);
    const swirlAmt = touchesDigit ? SWIRL * 0.1 : SWIRL;

    // Raw progress within the current segment (0..1) drives the staggered morph.
    const gp = scaled - i0;

    const time = state.clock.elapsedTime;
    const n = count * 3;
    for (let k = 0, pi = 0; k < n; k += 3, pi++) {
      const ph = phase[pi];

      // Per-particle staggered progress: particles start/finish at slightly
      // different times, so the shape flows into the next like a wave.
      const d = ph * 0.15915; // ph / 2π  → 0..1 stagger seed
      let lr = (gp - d * STAGGER) / (1 - STAGGER);
      if (lr < 0) lr = 0;
      else if (lr > 1) lr = 1;
      const lt = lr * lr * (3 - 2 * lr); // smoothstep
      const burst = Math.sin(lt * Math.PI); // 0 at ends, 1 mid-transition

      // Base interpolated position for this particle.
      let bx = a[k] + (b[k] - a[k]) * lt;
      let by = a[k + 1] + (b[k + 1] - a[k + 1]) * lt;
      let bz = a[k + 2] + (b[k + 2] - a[k + 2]) * lt;

      // Swirl the cloud about the view axis, peaking mid-transition.
      if (burst > 0.0001) {
        const ang = burst * swirlAmt;
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        const nx = bx * ca - by * sa;
        by = bx * sa + by * ca;
        bx = nx;
      }

      // Scatter outward with organic, time-varying noise (burst-scaled), plus a
      // faint idle shimmer so the resting shapes still feel alive.
      const sc = burst * SCATTER;
      const shim = 0.03 + sc;
      arr[k] = bx + Math.sin(time * 1.3 + ph) * shim;
      arr[k + 1] = by + Math.cos(time * 1.1 + ph * 1.7) * shim;
      arr[k + 2] = bz + Math.sin(time * 1.7 + ph * 0.5) * shim;

      // Hot core near center, then a white flash that peaks mid-transition.
      let ht = 0;
      if (hot > 0) {
        const rad = Math.sqrt(bx * bx + by * by);
        let f = 1 - rad / CORE_GLOW;
        if (f < 0) f = 0;
        ht = f * f * hot;
      }
      const fl = burst * FLASH;
      const r1 = baseColors[k] + (HOT_R - baseColors[k]) * ht;
      const g1 = baseColors[k + 1] + (HOT_G - baseColors[k + 1]) * ht;
      const b1 = baseColors[k + 2] + (HOT_B - baseColors[k + 2]) * ht;
      col[k] = (r1 + (1 - r1) * fl) * bright;
      col[k + 1] = (g1 + (1 - g1) * fl) * bright;
      col[k + 2] = (b1 + (1 - b1) * fl) * bright;
    }
    posAttr.needsUpdate = true;
    colAttr.needsUpdate = true;

    // Spin the disk in its own plane (galaxies only; others have SPIN 0).
    const spinSpeed = SPIN[i0] + (SPIN[i1] - SPIN[i0]) * t;
    if (spinSpeed !== 0) {
      spin.current += delta * spinSpeed;
    } else {
      // Non-spinning shapes (the digits, ring, sphere) must render upright.
      // spin.current is a forever-accumulating angle, so whatever value it
      // was left at when the last spin (e.g. the galaxy) stopped is
      // essentially random — it depends on how long the galaxy was on
      // screen. Left alone, that leftover angle gets applied as a rotation
      // around the origin to every shape after it, including the
      // off-center process digits, swinging the whole numeral around a
      // circle (right -> top -> upside-down -> ...) depending on dwell
      // time. Ease it back to the nearest upright multiple of a full turn
      // instead of leaving it frozen wherever it happened to stop.
      const rest = Math.round(spin.current / TAU) * TAU;
      spin.current += (rest - spin.current) * Math.min(1, delta / 0.4);
    }
    obj.rotation.z = spin.current;

    // Tilt the disk into perspective (galaxies), face-on for the ring/sphere.
    const tilt = TILT[i0] + (TILT[i1] - TILT[i0]) * t;
    grp.rotation.x = tilt;

    // Breathing: the whole field eases in and out from the center.
    const s = 0.92 + 0.14 * Math.sin(time * 0.85);
    grp.scale.setScalar(s);
  });

  return (
    <group ref={group}>
      <points ref={points}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[liveColors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          ref={material}
          size={BASE_SIZE}
          map={sprite}
          vertexColors
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          sizeAttenuation
          opacity={0.95}
        />
      </points>
    </group>
  );
}
