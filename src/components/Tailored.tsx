import Reveal from "@/components/Reveal";
import GenericToTailored from "@/components/GenericToTailored";
import { PHILOSOPHY } from "@/lib/content";

export default function Tailored() {
  return (
    <section id="tailored" className="relative px-5 py-28 sm:py-36">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <p className="mb-3 text-sm font-mono text-purple-glow/80">{PHILOSOPHY.eyebrow}</p>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">{PHILOSOPHY.headline}</h2>
            <p className="mt-5 text-lg leading-relaxed text-white/60">{PHILOSOPHY.intro}</p>

            <h3 className="mt-10 text-2xl font-semibold tracking-tight sm:text-3xl">
              <span className="text-gradient">{PHILOSOPHY.subhead}</span>
            </h3>
            <p className="mt-4 text-lg leading-relaxed text-white/60">{PHILOSOPHY.body}</p>

            <div className="mt-8 glass rounded-2xl p-6 sm:p-7">
              <p className="text-sm font-mono text-white/40">{PHILOSOPHY.analogyLabel}</p>
              <p className="mt-3 text-lg italic leading-relaxed text-white/75">
                &ldquo;{PHILOSOPHY.analogy}&rdquo;
              </p>
            </div>

            <p className="mt-10 text-xl font-semibold tracking-tight text-gradient sm:text-2xl">
              {PHILOSOPHY.closing}
            </p>
          </Reveal>

          <Reveal delay={120}>
            <GenericToTailored />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
