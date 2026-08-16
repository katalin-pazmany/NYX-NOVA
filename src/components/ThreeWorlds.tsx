"use client";

import Reveal from "@/components/Reveal";
import { WORLDS } from "@/lib/content";
import { CAPABILITY_ICONS } from "@/components/CapabilityIcons";

/** Design / Systems / Intelligence — three panels instead of six equal
 *  capability tiles. Sub-capabilities are always in the DOM (so touch/
 *  keyboard users get them for free) but read as a "reveal" via emphasis on
 *  hover/focus, not visibility. */
export default function ThreeWorlds() {
  return (
    <div className="mt-14 grid gap-5 sm:grid-cols-3">
      {WORLDS.map((w, i) => (
        <Reveal key={w.title} delay={i * 110} className="h-full">
          <div
            tabIndex={0}
            className="group glass relative h-full overflow-hidden rounded-2xl p-7 outline-none transition-all duration-300 hover:-translate-y-1.5 hover:border-white/25 hover:shadow-[0_24px_60px_-16px_rgba(123,59,255,0.5)] focus-visible:-translate-y-1.5 focus-visible:border-white/25 sm:p-8"
          >
            <div
              className={`absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gradient-to-br ${w.accent} opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-100 group-focus-within:opacity-100`}
              aria-hidden="true"
            />
            <div className="relative">
              <div className="flex items-center gap-2">
                {w.iconKeys.map((key) => {
                  const Icon = CAPABILITY_ICONS[key];
                  return (
                    <span
                      key={key}
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br ${w.accent} shadow-[0_6px_20px_-6px_rgba(90,60,220,0.7)]`}
                    >
                      <Icon className="h-4 w-4 text-white/90" />
                    </span>
                  );
                })}
              </div>

              <p className="mt-6 text-xs font-mono text-white/40">{w.tag}</p>
              <h3 className="mt-1 text-2xl font-semibold tracking-tight">{w.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/55">{w.tagline}</p>

              <div className="mt-6 border-t border-line pt-5">
                <ul className="space-y-2 text-sm text-white/40 transition-colors duration-300 group-hover:text-white/75 group-focus-within:text-white/75">
                  {w.items.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <span className="h-1 w-1 shrink-0 rounded-full bg-purple-glow/60 transition-transform duration-300 group-hover:scale-150 group-focus-within:scale-150" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
