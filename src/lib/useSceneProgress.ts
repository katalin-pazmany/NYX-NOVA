"use client";

import { useEffect, useRef } from "react";
import { getElementTop } from "@/lib/scrollAnchors";
import { getDigitShapeIndex } from "@/lib/processScroll";

const ANCHOR_IDS = ["top", "capabilities", "work", "process", "contact"];

function mapRange(v: number, inMin: number, inMax: number, outMin: number, outMax: number) {
  if (inMax <= inMin) return outMin;
  const t = Math.min(1, Math.max(0, (v - inMin) / (inMax - inMin)));
  return outMin + (outMax - outMin) * t;
}

/**
 * Tracks scroll position as a continuous shape-index float (0..7) into the
 * particle field's shape sequence (see SHAPES in shapes.ts), anchored to
 * real section positions rather than a flat fraction of total page height —
 * so shape transitions land where the matching sections actually are,
 * whatever their height. Returned in a ref (no re-renders) so the WebGL
 * render loop can read it every frame cheaply.
 */
export function useSceneProgress() {
  const progress = useRef(0);
  const anchors = useRef<number[]>([0, 0, 0, 0, 0]);

  useEffect(() => {
    const measure = () => {
      anchors.current = ANCHOR_IDS.map(getElementTop);
    };

    const update = () => {
      const [top, capabilities, work, process, contact] = anchors.current;
      const y = window.scrollY;

      let index: number;
      if (y <= capabilities) {
        index = mapRange(y, top, capabilities, 0, 1);
      } else if (y <= work) {
        index = mapRange(y, capabilities, work, 1, 2);
      } else if (y <= process) {
        index = mapRange(y, work, process, 2, 3);
      } else if (y <= contact) {
        index = getDigitShapeIndex(y, process, contact);
      } else {
        // Ease to the final shape over one more viewport of scroll past the
        // contact anchor, rather than snapping instantly at the boundary.
        index = mapRange(y, contact, contact + window.innerHeight, 6, 7);
      }
      progress.current = Math.min(7, Math.max(0, index));
    };

    const onScroll = () => update();
    const onResize = () => {
      measure();
      update();
    };

    measure();
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return progress;
}
