import ParticleField from "@/components/ParticleField";
import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import ProcessSequence from "@/components/ProcessSequence";
import { CAPABILITIES, WORK, TESTIMONIALS } from "@/lib/content";
import { CAPABILITY_ICONS } from "@/components/CapabilityIcons";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <ParticleField />
      <Nav />

      <main id="top" className="relative z-10">
        {/* ------------------------------ HERO ------------------------------ */}
        <section className="relative min-h-[100svh] flex flex-col items-center justify-center px-5 text-center">
          <Reveal
            as="h1"
            delay={80}
            className="max-w-4xl text-4xl sm:text-6xl md:text-7xl font-semibold leading-[1.03] tracking-tight"
          >
            <span className="text-gradient">I design interfaces</span>
            <br />
            and build the systems behind them
          </Reveal>

          <Reveal
            as="p"
            delay={160}
            className="mt-7 max-w-xl text-base sm:text-lg text-white/60 leading-relaxed"
          >
            I&apos;m a designer and builder working across web design, AI
            engineering, data science, and automation — crafting the interfaces
            and the intelligent systems that power them, end to end.
          </Reveal>

          <Reveal delay={240} className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#work"
              className="group relative inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue to-purple px-6 py-3 text-sm font-medium text-white shadow-[0_8px_40px_-8px_rgba(90,60,220,0.7)] hover:shadow-[0_10px_50px_-6px_rgba(120,80,255,0.85)] transition-all"
            >
              View my work
              <span className="transition-transform group-hover:translate-x-0.5">→</span>
            </a>
            <a
              href="#capabilities"
              className="pill inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-white/80 hover:text-white hover:border-white/25 transition-colors"
            >
              What I do
            </a>
          </Reveal>

        </section>

        {/* ------------------------------ ABOUT ------------------------------ */}
        <section id="about" className="relative px-5 py-28 sm:py-36">
          <div className="mx-auto max-w-3xl">
            <Reveal>
              <div className="glass rounded-3xl p-8 sm:p-12">
                <p className="text-sm font-mono text-purple-glow/80 mb-3">{"// about"}</p>
                <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight">
                  One person, <span className="text-gradient">start to finish</span>
                </h2>
                <p className="mt-6 text-white/60 text-lg leading-relaxed">
                  I&apos;m Katalin Pazmány. I bring a finance background to every
                  engagement, which means I start by understanding the business
                  case, not just the interface. I&apos;m complementing that with
                  a Data Science &amp; AI degree at the University of Liverpool,
                  giving me a technical grounding to match. I design and build
                  end to end — interface, backend, and the systems that connect
                  them — so there&apos;s no handoff gap between what&apos;s
                  designed and what ships. Precision is non-negotiable for me —
                  the kind of detail most people don&apos;t notice until
                  it&apos;s missing. Recent work includes an adoption platform
                  for a nonprofit dog rescue, a booking site for a family-run
                  boarding kennel, and a ticketing system for a local cinema
                  with live payments and a full CI/CD pipeline.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href="https://github.com/katalin-pazmany"
                    target="_blank"
                    rel="noreferrer"
                    className="pill inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-white/75 hover:text-white transition-colors"
                  >
                    GitHub
                  </a>
                  <a
                    href="https://www.linkedin.com/in/katalin-pazmany"
                    target="_blank"
                    rel="noreferrer"
                    className="pill inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-white/75 hover:text-white transition-colors"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---------------------------- MARQUEE ----------------------------- */}
        <section className="relative py-6 border-y border-line overflow-hidden">
          <Marquee />
        </section>

        {/* -------------------------- CAPABILITIES -------------------------- */}
        <section id="capabilities" className="relative px-5 py-28 sm:py-36">
          <div className="mx-auto max-w-6xl">
            <Reveal className="max-w-2xl">
              <p className="text-sm font-mono text-purple-glow/80 mb-3">{"// what I do"}</p>
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight">
                One person, the <span className="text-gradient">whole stack</span>
              </h2>
              <p className="mt-4 text-white/55 text-lg">
                Design and engineering aren&apos;t separate steps — I build both, so the
                interface and the infrastructure move as one.
              </p>
            </Reveal>

            <div className="mt-14 grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
              {CAPABILITIES.map((c, i) => {
                const Icon = CAPABILITY_ICONS[c.icon];
                return (
                <Reveal key={c.title} delay={i * 90}>
                  <div className="glass group h-full rounded-2xl p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1.5 hover:scale-[1.02] hover:border-white/25 hover:shadow-[0_24px_60px_-16px_rgba(123,59,255,0.5)]">
                    <div
                      className={`mb-6 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${c.accent} shadow-[0_6px_24px_-6px_rgba(90,60,220,0.7)]`}
                    >
                      <Icon className="h-5 w-5 text-white/90" />
                    </div>
                    <p className="text-xs font-mono text-white/40 mb-2">{c.tag}</p>
                    <h3 className="text-xl font-semibold tracking-tight">{c.title}</h3>
                    <p className="mt-3 text-sm text-white/55 leading-relaxed">{c.body}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {c.points.map((p) => (
                        <li
                          key={p}
                          className="rounded-full border border-line px-2.5 py-1 text-xs text-white/60"
                        >
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* ------------------------------ WORK ------------------------------ */}
        <section id="work" className="relative px-5 py-28 sm:py-36">
          <div className="mx-auto max-w-6xl">
            <Reveal className="flex items-end justify-between gap-6 flex-wrap">
              <div>
                <p className="text-sm font-mono text-purple-glow/80 mb-3">{"// selected work"}</p>
                <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight">
                  Things I&apos;ve <span className="text-gradient">built</span>
                </h2>
              </div>
              <p className="text-white/45 text-sm max-w-xs">
                A few recent projects spanning design, pipelines, and data.
              </p>
            </Reveal>

            <div className="mt-14 grid gap-5 sm:grid-cols-2">
              {WORK.map((w, i) => {
                const card = (
                  <article className="glass group relative h-full overflow-hidden rounded-2xl p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1.5 hover:scale-[1.02] hover:border-white/25 hover:shadow-[0_24px_60px_-16px_rgba(123,59,255,0.5)]">
                    <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gradient-to-br from-blue/30 to-purple/30 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                    <div className="relative">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono text-white/40">{w.kind}</span>
                        {!w.comingSoon && (
                          <span className="text-white/30 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">
                            ↗
                          </span>
                        )}
                      </div>
                      <h3 className="mt-4 text-2xl font-semibold tracking-tight">{w.name}</h3>
                      <p className="mt-2 text-sm text-white/55 leading-relaxed">{w.desc}</p>
                      <div className="mt-6 flex flex-wrap gap-2">
                        {w.tags.map((t) => (
                          <span
                            key={t}
                            className="rounded-full border border-line px-2.5 py-1 text-xs text-white/55"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                );

                return (
                  <Reveal key={w.slug} delay={(i % 2) * 90}>
                    {w.comingSoon ? (
                      <div className="h-full opacity-50">{card}</div>
                    ) : (
                      <Link href={`/work/${w.slug}`} className="block h-full">{card}</Link>
                    )}
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        <ProcessSequence />

        {/* -------------------------- TESTIMONIALS --------------------------- */}
        <section id="testimonials" className="relative px-5 py-28 sm:py-36">
          <div className="mx-auto max-w-6xl">
            <Reveal className="max-w-2xl">
              <p className="text-sm font-mono text-purple-glow/80 mb-3">{"// what people say"}</p>
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight">
                What people <span className="text-gradient">actually say</span>
              </h2>
            </Reveal>

            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:auto-rows-fr">
              {TESTIMONIALS.map((t, i) => (
                <Reveal key={t.name} delay={i * 90} className="h-full">
                  <figure className="glass flex h-full min-h-[300px] flex-col rounded-2xl p-7 sm:p-8 transition-all duration-300 hover:-translate-y-1.5 hover:scale-[1.02] hover:border-white/25 hover:shadow-[0_24px_60px_-16px_rgba(123,59,255,0.5)]">
                    <blockquote className="flex-1 text-sm text-white/70 leading-relaxed">
                      &ldquo;{t.quote}&rdquo;
                    </blockquote>
                    <figcaption className="mt-8 flex items-center gap-3">
                      <span
                        className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${t.accent} text-xs font-semibold text-white shadow-[0_6px_20px_-6px_rgba(90,60,220,0.7)]`}
                      >
                        {t.initials}
                      </span>
                      <span>
                        <span className="block text-sm font-medium text-white">{t.name}</span>
                        <span className="block text-xs text-white/45">{t.role}</span>
                      </span>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------------------- CONTACT ----------------------------- */}
        <section id="contact" className="relative px-5 py-28 sm:py-40">
          <div className="mx-auto max-w-4xl">
            <Reveal>
              <div className="glass relative overflow-hidden rounded-3xl px-6 py-16 sm:px-14 sm:py-20 text-center">
                <div className="absolute inset-0 -z-[1] bg-[radial-gradient(60%_80%_at_50%_0%,rgba(123,59,255,0.22),transparent_70%)]" />
                <p className="text-sm font-mono text-purple-glow/80 mb-4">{"// let's build"}</p>
                <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-tight">
                  Have something <span className="text-gradient">ambitious</span> in mind?
                </h2>
                <p className="mx-auto mt-5 max-w-lg text-white/55 text-lg">
                  Whether it&apos;s a bold interface, a data pipeline, or the whole
                  thing end to end — let&apos;s talk about it.
                </p>
                <ContactForm />
              </div>
            </Reveal>
          </div>
        </section>

        {/* ----------------------------- FOOTER ----------------------------- */}
        <footer className="relative border-t border-line px-5 py-10">
          <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/40">
            <span>© {new Date().getFullYear()} Nyx Nova. Designed & built end to end.</span>
            <div className="flex items-center gap-5">
              <a href="#work" className="hover:text-white/80 transition-colors">Work</a>
              <a href="#capabilities" className="hover:text-white/80 transition-colors">Capabilities</a>
              <a
                href="https://github.com/katalin-pazmany"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white/80 transition-colors"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/katalin-pazmany"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white/80 transition-colors"
              >
                LinkedIn
              </a>
              <a href="mailto:pazmany.katalin2915@gmail.com" className="hover:text-white/80 transition-colors">Email</a>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}

function Marquee() {
  const items = [
    "Next.js", "React", "TypeScript", "Three.js", "Postgres", "Python",
    "ETL / ELT", "WebGL", "Tailwind", "Framer Motion", "SQL", "Streaming",
    "Design Systems", "APIs",
  ];
  const row = [...items, ...items];
  return (
    <div className="marquee flex w-max gap-10 whitespace-nowrap text-sm tracking-wide text-white/30">
      {row.map((t, i) => (
        <span key={i} className="flex shrink-0 items-center gap-10">
          {t}
          <span className="text-purple-glow/40">◆</span>
        </span>
      ))}
    </div>
  );
}
