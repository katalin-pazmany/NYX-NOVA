"use client";

import { useEffect, useRef, useState } from "react";
import { getElementTop } from "@/lib/scrollAnchors";
import { getActiveStep } from "@/lib/processScroll";

/** Which Process step (0..3) is currently active, based on scroll position
 *  within the [#process, #contact) range. Uses state (not a ref) since it
 *  drives visible UI content, unlike the particle scene's ref-based tracking. */
export function useProcessStep(): number {
  const [step, setStep] = useState(0);
  const anchors = useRef({ process: 0, contact: 0 });

  useEffect(() => {
    const measure = () => {
      anchors.current = {
        process: getElementTop("process"),
        contact: getElementTop("contact"),
      };
    };

    const update = () => {
      setStep(getActiveStep(window.scrollY, anchors.current.process, anchors.current.contact));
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

  return step;
}
