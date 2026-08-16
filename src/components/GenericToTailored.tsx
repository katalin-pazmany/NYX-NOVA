"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PHILOSOPHY } from "@/lib/content";

const STEPS = PHILOSOPHY.steps; // Audience -> Brand -> Goals -> Workflow -> System
const STEP_MS = 1000;

/** A plain wireframe mock re-skins itself into a designed one, one label at
 *  a time (AUDIENCE -> BRAND -> GOALS -> WORKFLOW -> SYSTEM), the moment it
 *  scrolls into view. Runs once and holds on the final "tailored" state —
 *  this is a transformation, not a loop. */
export default function GenericToTailored() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            if (reduced) setStep(STEPS.length - 1);
            setActive(true);
            io.disconnect();
          }
        });
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!active || step >= STEPS.length - 1) return;
    const t = setTimeout(() => setStep((s) => s + 1), STEP_MS);
    return () => clearTimeout(t);
  }, [active, step]);

  const t = active ? step / (STEPS.length - 1) : 0;

  return (
    <div ref={ref} className="glass rounded-2xl p-6 sm:p-8">
      <div
        className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0a0a16] p-5 transition-[filter] duration-700"
        style={{ filter: `grayscale(${1 - t})` }}
      >
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
        </div>

        <div
          className="mt-4 h-3 rounded-full bg-gradient-to-r from-blue to-purple transition-all duration-700"
          style={{ width: `${30 + t * 40}%`, opacity: 0.25 + t * 0.75 }}
          aria-hidden="true"
        />

        <div className="mt-4 grid grid-cols-3 gap-2" aria-hidden="true">
          <div
            className="col-span-2 h-16 rounded-lg bg-white/[0.06] transition-all duration-700"
            style={{ transform: `translateY(${(1 - t) * 4}px)` }}
          />
          <div
            className="h-16 rounded-lg transition-all duration-700"
            style={{
              background:
                t > 0.4 ? "linear-gradient(135deg, var(--blue), var(--purple))" : "rgba(255,255,255,0.06)",
              opacity: 0.35 + t * 0.65,
            }}
          />
        </div>

        <div
          className="mt-2 h-8 rounded-lg bg-white/[0.05] transition-all duration-700"
          style={{ width: `${70 - t * 20}%` }}
          aria-hidden="true"
        />

        <AnimatePresence mode="wait">
          <motion.span
            key={active ? STEPS[step] : "generic"}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.3 }}
            className="mt-4 inline-block rounded-full border border-line bg-white/[0.03] px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-purple-glow/80"
          >
            {active ? STEPS[step] : "Generic"}
          </motion.span>
        </AnimatePresence>
      </div>

      <div className="mt-6 flex items-center justify-between gap-2">
        {STEPS.map((s, i) => (
          <div key={s} className="flex flex-1 flex-col items-center gap-2">
            <span
              className={`h-1.5 w-full rounded-full transition-colors duration-500 ${
                active && i <= step ? "bg-gradient-to-r from-blue to-purple" : "bg-white/10"
              }`}
            />
            <span
              className={`text-[10px] font-mono uppercase tracking-wider transition-colors duration-500 ${
                active && i <= step ? "text-white/70" : "text-white/30"
              }`}
            >
              {s}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
