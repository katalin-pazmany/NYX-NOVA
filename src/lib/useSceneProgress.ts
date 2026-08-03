"use client";

import { useEffect, useRef } from "react";
import { getElementTop } from "@/lib/scrollAnchors";
import { getDigitShapeIndex } from "@/lib/processScroll";

const ANCHOR_IDS = ["top", "capabilities", "work", "process", "testimonials", "contact"];

function mapRange(v: number, inMin: number, inMax: number, outMin: number, outMax: number) {
  if (inMax <= inMin) return outMin;
  const t = Math.min(1, Math.max(0, (v - inMin) / (inMax - inMin)));
  return outMin + (outMax - outMin) * t;
}

/**
 * Tracks scroll position as a continuous shape-index float (0..8) into the
 * particle field's shape sequence (see SHAPES in shapes.ts), anchored to
 * real section positions rather than a flat fraction of total page height —
 * so shape transitions land where the matching sections actually are,
 * whatever their height. Returned in a ref (no re-renders) so the WebGL
 * render loop can read it every frame cheaply.
 */
// Time constant (seconds) for easing the smoothed progress toward the raw
// scroll target — higher = lazier/smoother, lower = snappier/more literal.
// Decouples the particle morph from individual wheel-notch scroll events
// (which land in large discrete jumps on non-trackpad mice) so it always
// animates fluidly regardless of input device.
const SMOOTHING_TAU = 0.15;

export function useSceneProgress() {
  const progress = useRef(0);
  const target = useRef(0);
  const anchors = useRef<number[]>([0, 0, 0, 0, 0, 0]);

  useEffect(() => {
    const measure = () => {
      anchors.current = ANCHOR_IDS.map(getElementTop);
    };

    const updateTarget = () => {
      const [top, capabilities, work, process, testimonials, contact] = anchors.current;
      const y = window.scrollY;

      let index: number;
      if (y <= capabilities) {
        index = mapRange(y, top, capabilities, 0, 1);
      } else if (y <= work) {
        index = mapRange(y, capabilities, work, 1, 2);
      } else if (y <= process) {
        index = mapRange(y, work, process, 2, 3);
      } else if (y <= testimonials) {
        // Digit sequence spans exactly the Process section's own scroll
        // track (process -> testimonials), not the much longer process ->
        // contact range, so the last digit doesn't get stuck held through
        // the entire Testimonials section.
        index = getDigitShapeIndex(y, process, testimonials);
      } else if (y <= contact) {
        // Morph the held final digit into the testimonial ring over just the
        // first slice of the Testimonials section, then hold the ring for
        // the rest of it — spreading the morph across the whole section (as
        // before) meant the ring only fully formed right as Contact began,
        // so "4" was still what showed for most of Testimonials.
        const morphFrac = 0.08;
        index = mapRange(y, testimonials, testimonials + (contact - testimonials) * morphFrac, 6, 7);
      } else {
        // Morph the ring into the open galaxy over the first viewport of
        // the Contact section, rather than snapping instantly at the edge.
        index = mapRange(y, contact, contact + window.innerHeight, 7, 8);
      }
      target.current = Math.min(8, Math.max(0, index));
    };

    const onScroll = () => updateTarget();
    const onResize = () => {
      measure();
      updateTarget();
    };

    measure();
    updateTarget();
    progress.current = target.current;
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    let raf = requestAnimationFrame(tick);
    let last = performance.now();
    function tick(now: number) {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      const k = 1 - Math.exp(-dt / SMOOTHING_TAU);
      progress.current += (target.current - progress.current) * k;
      raf = requestAnimationFrame(tick);
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return progress;
}
