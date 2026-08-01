import { useEffect, useRef } from "react";

/**
 * Tracks page scroll as a 0..1 progress value in a ref (no re-renders),
 * so the render loop can read it every frame cheaply.
 */
export function useScrollProgress() {
  const progress = useRef(0);

  useEffect(() => {
    const update = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      progress.current = max > 0 ? Math.min(1, Math.max(0, doc.scrollTop / max)) : 0;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return progress;
}
