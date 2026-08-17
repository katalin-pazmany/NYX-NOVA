import ParticleField from "@/components/ParticleField";
import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import ProcessSequence from "@/components/ProcessSequence";
import ThreeWorlds from "@/components/ThreeWorlds";
import Tailored from "@/components/Tailored";
import ArchitectureDiagram from "@/components/ArchitectureDiagram";
import SystemStatus from "@/components/SystemStatus";
import { WORK, TESTIMONIALS, ARCHITECTURE } from "@/lib/content";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <ParticleField />
      <Nav />

      <main id="top" className="relative z-10">
        {/* ------------------------------ HERO ------------------------------ */}
        <section className="relative min-h-[100svh] flex flex-col items-center justify-center px-5 text-center overflow-hidden">
          <div
            className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center select-none"
            aria-hidden="true"
          >
            {/* Pre-cropped tight to just the owl (see scripts that made
                nyx-nova-owl.png) — no wordmark, no empty margin baked in, so
                centering it here centers the actual artwork, not a box. */}
            <img
              src="/nyx-nova-owl.png"
              alt=""
              className="h-[min(75vh,620px)] w-auto opacity-60"
            />
          </div>

          {/* Oval vignette between the owl (z-0) and the text (z-10) — dims
              the artwork right behind the copy for legibility, fading to
              nothing at the edges so it reads as atmosphere, not a shape. */}
          <div
            className="pointer-events-none absolute inset-0 z-[5]"
            aria-hidden="true"
            style={{
              background:
                "radial-gradient(ellipse 55% 42% at 50% 50%, rgba(4,4,10,0.8) 0%, rgba(4,4,10,0.5) 45%, rgba(4,4,10,0.2) 65%, transparent 80%)",
            }}
          />

          <div className="relative z-10 flex flex-col items-center">
            <Reveal
              as="h1"
              delay={80}
              className="max-w-4xl text-4xl sm:text-6xl md:text-7xl font-semibold leading-[1.03] tracking-tight"
            >
              <span className="text-gradient">There is more</span>
              <br />
              behind the interface
            </Reveal>

            <Reveal
              as="p"
              delay={160}
              className="mt-7 max-w-xl text-base sm:text-lg text-white/60 leading-relaxed"
            >
              Digital products, websites, and the systems behind them — tailored around
              the business that needs them, not the other way around.
            </Reveal>

            <Reveal delay={240} className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#contact"
                className="group relative inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue to-purple px-6 py-3 text-sm font-medium text-white shadow-[0_8px_40px_-8px_rgba(90,60,220,0.7)] hover:shadow-[0_10px_50px_-6px_rgba(120,80,255,0.85)] transition-all"
              >
                Start a project
                <span className="transition-transform group-hover:translate-x-0.5">→</span>
              </a>
              <a
                href="#work"
                className="pill inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-white/80 hover:text-white hover:border-white/25 transition-colors"
              >
                Explore the work
              </a>
            </Reveal>
          </div>
        </section>

        {/* ------------------------------ ABOUT ------------------------------ */}
        <section id="about" className="relative px-5 py-28 sm:py-36">
          <div className="mx-auto max-w-3xl">
            <Reveal>
              <div className="glass rounded-3xl p-8 sm:p-12">
                <p className="text-sm font-mono text-purple-glow/80 mb-3">{"// about"}</p>
                <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-tight">
                  I don&apos;t start with the website.
                  <br />
                  <span className="text-gradient">I start with the business.</span>
                </h2>
                <p className="mt-6 text-white/60 text-lg leading-relaxed">
                  I&apos;m Katalin Pazmány. Before anything gets designed or built, I look at
                  how the business actually operates — who it&apos;s trying to reach, how
                  customers experience it, where information moves, where work gets stuck,
                  and what technology should exist behind the product. I bring a finance
                  background to every engagement, so the business case comes first, and
                  I&apos;m complementing that with a Data Science &amp; AI degree at the
                  University of Liverpool for the technical grounding to match. I design and
                  build end to end — interface, backend, and the systems that connect them —
                  so there&apos;s no handoff gap between what&apos;s designed and what ships.
                </p>
                <p className="mt-6 text-lg font-medium text-white/85">
                  Understand the business first. Build the right system second.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href="#work"
                    className="pill inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-white/85 hover:text-white hover:border-white/25 transition-colors"
                  >
                    See my work
                  </a>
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

        {/* ---------------------------- THREE WORLDS ------------------------- */}
        <section id="worlds" className="relative px-5 py-28 sm:py-36">
          <div className="mx-auto max-w-6xl">
            <Reveal className="max-w-2xl">
              <p className="text-sm font-mono text-purple-glow/80 mb-3">{"// what I do"}</p>
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight">
                Design, systems, <span className="text-gradient">intelligence</span>
              </h2>
              <p className="mt-4 text-white/55 text-lg">
                Three areas of depth, not six equal checkboxes — the interface and the
                infrastructure underneath it move as one.
              </p>
            </Reveal>

            <ThreeWorlds />
          </div>
        </section>

        {/* --------------------------- TAILORED ------------------------------ */}
        <Tailored />

        {/* ------------------------------ WORK ------------------------------ */}
        <section id="work" className="relative px-5 py-28 sm:py-36">
          <div className="mx-auto max-w-6xl">
            <Reveal className="flex items-end justify-between gap-6 flex-wrap">
              <div>
                <p className="text-sm font-mono text-purple-glow/80 mb-3">{"// case studies"}</p>
                <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight">
                  Things I&apos;ve <span className="text-gradient">built</span>
                </h2>
              </div>
              <p className="text-white/45 text-sm max-w-xs">
                Not just websites — the systems, data and infrastructure running behind them.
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

        {/* -------------------------- ARCHITECTURE --------------------------- */}
        <section id="architecture" className="relative px-5 py-28 sm:py-36">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
              <Reveal>
                <p className="text-sm font-mono text-purple-glow/80 mb-3">{ARCHITECTURE.eyebrow}</p>
                <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight">
                  {ARCHITECTURE.headline}
                </h2>
                <p className="mt-5 text-white/60 text-lg leading-relaxed">{ARCHITECTURE.sub}</p>
                <p className="mt-6 text-white/45 text-sm font-mono">
                  {"design → systems → data → ai → automation → result"}
                </p>
              </Reveal>

              <Reveal delay={120}>
                <ArchitectureDiagram />
              </Reveal>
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
                <Reveal
                  key={t.name}
                  delay={i * 90}
                  className={`h-full ${i === TESTIMONIALS.length - 1 ? "sm:col-span-2 lg:col-span-3" : ""}`}
                >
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
                  Have a business problem that needs{" "}
                  <span className="text-gradient">more than a website</span>?
                </h2>
                <p className="mx-auto mt-5 max-w-lg text-white/55 text-lg">
                  Tell me what you&apos;re trying to build, fix, or automate.
                </p>
                <ContactForm />
              </div>
            </Reveal>
          </div>
        </section>

        {/* ----------------------------- FOOTER ----------------------------- */}
        <footer className="relative border-t border-line px-5 py-14 overflow-hidden">
          <div
            className="pointer-events-none absolute inset-0 -z-[1]"
            aria-hidden="true"
            style={{
              background:
                "radial-gradient(50% 100% at 50% 100%, rgba(90,60,220,0.14), transparent 70%)",
            }}
          />
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="font-display font-bold uppercase tracking-[0.22em] text-lg">nyx nova</p>
                <p className="mt-2 text-sm text-white/40">Design / Systems / Intelligence</p>
                <a
                  href="#contact"
                  className="pill mt-6 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-white/85 hover:text-white transition-colors"
                >
                  Start a project →
                </a>
              </div>

              <SystemStatus className="sm:min-w-[220px]" />
            </div>

            <div className="mt-12 flex flex-col items-center gap-4 border-t border-line pt-8 text-sm text-white/40 sm:flex-row sm:justify-between">
              <span>© {new Date().getFullYear()} Nyx Nova. Designed &amp; built end to end.</span>
              <div className="flex items-center gap-5">
                <a href="#work" className="hover:text-white/80 transition-colors">Work</a>
                <a href="#worlds" className="hover:text-white/80 transition-colors">Capabilities</a>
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
                <a href="mailto:pazmany.katalin@gmail.com" className="hover:text-white/80 transition-colors">Email</a>
              </div>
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
