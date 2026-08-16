// Small recurring "technical instrumentation" detail — used sparingly (hero
// + footer only) so it reads as a signature brand detail, not a gimmick.
// Purely decorative, so it's hidden from assistive tech rather than
// announced as real system telemetry.
const STATUS: { label: string; value: string }[] = [
  { label: "INTERFACE", value: "READY" },
  { label: "DATA", value: "STREAMING" },
  { label: "AUTOMATION", value: "ACTIVE" },
  { label: "AI", value: "ONLINE" },
  { label: "INFRASTRUCTURE", value: "STABLE" },
];

export default function SystemStatus({ className = "" }: { className?: string }) {
  return (
    <div className={`font-mono text-[11px] ${className}`} aria-hidden="true">
      <p className="mb-2.5 text-[10px] uppercase tracking-[0.25em] text-white/25">
        Nyx Nova / System
      </p>
      <div className="space-y-1.5">
        {STATUS.map((s, i) => (
          <div key={s.label} className="flex items-baseline gap-2">
            <span
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-purple-glow/70"
              style={{ animation: "pulse-dot 2.6s ease-in-out infinite", animationDelay: `${i * 0.3}s` }}
            />
            <span className="shrink-0 text-white/40">{s.label}</span>
            <span className="h-px flex-1 translate-y-[-3px] border-b border-dotted border-white/15" />
            <span className="shrink-0 text-white/55">{s.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
