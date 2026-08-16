"use client";

import { AnimatePresence, motion } from "framer-motion";
import Reveal from "@/components/Reveal";
import { PROCESS, PROCESS_NOTE } from "@/lib/content";
import { useProcessStep } from "@/lib/useProcessStep";

export default function ProcessSequence() {
  const activeIndex = useProcessStep();
  const step = PROCESS[activeIndex];

  return (
    <section id="process" className="relative">
      {/* Tall scroll track: one viewport-height "beat" per step, driving both
          the pinned panel below and the particle digit forming beside it
          (see useSceneProgress / processScroll.ts). */}
      <div className="relative" style={{ height: `${PROCESS.length * 100}vh` }}>
        {/* [transform:translateZ(0)] forces this sticky panel onto its own
            composited layer. Without it, Chromium has been observed to lay
            the panel out and hit-test it correctly while never actually
            rasterizing it — a real (if obscure) sticky+compositing paint
            bug, not just an animation timing issue. Tailwind's built-in
            `transform-gpu` utility doesn't emit a `transform` at all unless
            paired with a translate/rotate/scale utility, so it's a no-op
            here — hence the explicit arbitrary property instead. */}
        <div className="sticky top-0 flex min-h-screen flex-col items-center justify-center px-5 py-28 will-change-transform [transform:translateZ(0)]">
          <Reveal className="max-w-2xl text-center">
            <p className="text-sm font-mono text-purple-glow/80 mb-3">{"// how I work"}</p>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight">
              From idea to <span className="text-gradient">running system</span>
            </h2>
          </Reveal>

          <div className="mt-14 max-w-xl text-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={step.n}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
              >
                <h3 className="text-2xl sm:text-3xl font-semibold">{step.t}</h3>
                <p className="mt-4 text-white/60 text-lg leading-relaxed">{step.d}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-10 flex items-center justify-center gap-3">
            {PROCESS.map((s, i) => (
              <span
                key={s.n}
                className={`h-1.5 w-8 rounded-full transition-colors duration-300 ${
                  i === activeIndex ? "bg-gradient-to-r from-blue to-purple" : "bg-white/15"
                }`}
              />
            ))}
          </div>

          <p className="mt-8 text-xs font-mono uppercase tracking-[0.2em] text-white/35">
            {PROCESS_NOTE}
          </p>
        </div>
      </div>
    </section>
  );
}
