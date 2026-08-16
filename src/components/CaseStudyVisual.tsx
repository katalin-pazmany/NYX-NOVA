type Props = {
  name: string;
  videoUrl?: string;
};

/** Video-ready slot for a case study. Plays a real embed the moment
 *  `videoUrl` is supplied; until then, a deliberately-designed placeholder
 *  panel sized/framed identically, so dropping in a video later is a
 *  one-line change with no layout shift. */
export default function CaseStudyVisual({ name, videoUrl }: Props) {
  if (videoUrl) {
    return (
      <div className="mt-10 overflow-hidden rounded-2xl border border-line bg-black">
        <video src={videoUrl} controls playsInline className="aspect-video w-full" aria-label={`${name} walkthrough`} />
      </div>
    );
  }

  return (
    <div className="relative mt-10 aspect-video overflow-hidden rounded-2xl border border-line glass">
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(120deg, rgba(47,91,255,0.18), rgba(123,59,255,0.14) 45%, rgba(4,4,10,0) 75%)",
        }}
        aria-hidden="true"
      />
      <div className="scanline absolute inset-0" aria-hidden="true" />
      <div className="relative flex h-full flex-col items-center justify-center gap-3 px-6 text-center">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/5">
          <svg viewBox="0 0 24 24" className="h-4 w-4 translate-x-[1px] fill-white/70" aria-hidden="true">
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-white/35">System preview / recording</p>
        <p className="max-w-xs text-sm text-white/45">
          A full walkthrough of {name} is on the way — check back soon.
        </p>
      </div>
    </div>
  );
}
