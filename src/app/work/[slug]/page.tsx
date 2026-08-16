import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import ParticleField from "@/components/ParticleField";
import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import CaseStudyVisual from "@/components/CaseStudyVisual";
import { WORK } from "@/lib/content";

type Params = { slug: string };

function findWork(slug: string) {
  return WORK.find((w) => w.slug === slug && !w.comingSoon);
}

export function generateStaticParams() {
  return WORK.filter((w) => !w.comingSoon).map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const work = findWork(slug);
  if (!work) return {};
  return { title: `${work.name} — Nyx Nova`, description: work.desc };
}

export default async function WorkCaseStudy({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const work = findWork(slug);
  if (!work) notFound();

  return (
    <>
      <ParticleField />
      <Nav />
      <main className="relative z-10 px-5 py-32">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <Link href="/#work" className="text-sm text-white/50 hover:text-white/80 transition-colors">
              ← Back to work
            </Link>

            <p className="mt-6 text-sm font-mono text-purple-glow/80">{work.tag}</p>
            <h1 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-tight">{work.name}</h1>
            <p className="mt-3 text-white/50">{work.kind}</p>

            <div className="mt-5 flex flex-wrap gap-2">
              {work.tags.map((t) => (
                <span key={t} className="rounded-full border border-line px-2.5 py-1 text-xs text-white/60">
                  {t}
                </span>
              ))}
            </div>

            <CaseStudyVisual name={work.name} videoUrl={work.videoUrl} />

            {work.problem && (
              <section className="mt-10">
                <h2 className="text-sm font-mono text-purple-glow/80 mb-3">{"// the problem"}</h2>
                <p className="text-white/70 text-lg leading-relaxed">{work.problem}</p>
              </section>
            )}

            {work.approach && (
              <section className="mt-10">
                <h2 className="text-sm font-mono text-purple-glow/80 mb-3">{"// the approach"}</h2>
                <p className="text-white/70 text-lg leading-relaxed">{work.approach}</p>
              </section>
            )}

            {work.solution && (
              <section className="mt-10">
                <h2 className="text-sm font-mono text-purple-glow/80 mb-3">{"// the solution"}</h2>
                <p className="text-white/70 text-lg leading-relaxed">{work.solution}</p>
              </section>
            )}

            {work.system && (
              <section className="mt-10">
                <h2 className="text-sm font-mono text-purple-glow/80 mb-3">{"// the system"}</h2>
                <p className="text-white/70 text-lg leading-relaxed">{work.system}</p>
              </section>
            )}

            {work.tech && work.tech.length > 0 && (
              <section className="mt-10">
                <h2 className="text-sm font-mono text-purple-glow/80 mb-3">{"// technology"}</h2>
                <div className="flex flex-wrap gap-2">
                  {work.tech.map((t) => (
                    <span
                      key={t}
                      className="glass rounded-full px-3.5 py-1.5 text-xs text-white/70"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </section>
            )}

            {work.outcome && (
              <section className="mt-10">
                <h2 className="text-sm font-mono text-purple-glow/80 mb-3">{"// outcome"}</h2>
                <p className="text-white/70 text-lg leading-relaxed">{work.outcome}</p>
              </section>
            )}

            <div className="mt-12 flex flex-wrap gap-3">
              {work.href && (
                <a
                  href={work.href}
                  target="_blank"
                  rel="noreferrer"
                  className="pill inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-white/85 hover:text-white transition-colors"
                >
                  Visit live site ↗
                </a>
              )}
              {work.repoHref && (
                <a
                  href={work.repoHref}
                  target="_blank"
                  rel="noreferrer"
                  className="pill inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-white/85 hover:text-white transition-colors"
                >
                  View repo ↗
                </a>
              )}
            </div>
          </Reveal>
        </div>
      </main>
    </>
  );
}
