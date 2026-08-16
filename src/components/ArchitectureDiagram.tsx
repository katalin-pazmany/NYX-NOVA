"use client";

import { useEffect, useRef, useState } from "react";
import { ARCHITECTURE } from "@/lib/content";

// Hand-placed rather than derived from `row` — only nine nodes, and explicit
// coordinates keep the diagonal NYX NOVA -> Design/Systems fan-out and the
// straight trunk below it reading cleanly at any viewBox size.
const POS: Record<string, { x: number; y: number }> = {
  nyx: { x: 200, y: 34 },
  design: { x: 116, y: 150 },
  systems: { x: 284, y: 150 },
  interface: { x: 116, y: 270 },
  api: { x: 284, y: 270 },
  data: { x: 200, y: 382 },
  ai: { x: 200, y: 482 },
  automation: { x: 200, y: 582 },
  result: { x: 200, y: 676 },
};

function dist(a: { x: number; y: number }, b: { x: number; y: number }) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

/** System-architecture section visual: an inline SVG node/line diagram
 *  (not more WebGL load) that illuminates node-by-node and edge-by-edge the
 *  first time it scrolls into view — a constellation that happens to be a
 *  software architecture diagram. */
export default function ArchitectureDiagram() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setActive(true);
            io.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrapRef} className="mx-auto max-w-md">
      <svg
        viewBox="0 0 400 720"
        className="h-auto w-full"
        role="img"
        aria-label="System architecture diagram: Nyx Nova connects Design and Systems through the Interface and API into Data, then AI, Automation, and the Result."
      >
        <defs>
          {/* userSpaceOnUse, not the (default) objectBoundingBox: several
              edges in this diagram are perfectly vertical, and a gradient
              keyed to a zero-width bounding box paints nothing at all. */}
          <linearGradient id="archLine" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="720">
            <stop offset="0" stopColor="#2f5bff" />
            <stop offset="1" stopColor="#a56bff" />
          </linearGradient>
          <radialGradient id="archNode" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="0.45" stopColor="#a56bff" />
            <stop offset="1" stopColor="#2f5bff" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* faint coordinate grid — a technical detail that rewards a closer look */}
        {[150, 270, 382, 482, 582].map((y) => (
          <line key={y} x1="24" y1={y} x2="376" y2={y} stroke="#7882dc" strokeOpacity="0.1" strokeWidth="0.5" strokeDasharray="1 5" />
        ))}

        {ARCHITECTURE.edges.map(([from, to], i) => {
          const a = POS[from];
          const b = POS[to];
          const len = dist(a, b);
          return (
            <line
              key={`${from}-${to}`}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              stroke="url(#archLine)"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeDasharray={len}
              strokeDashoffset={active ? 0 : len}
              style={{
                opacity: active ? 0.7 : 0,
                transition: `stroke-dashoffset 0.9s cubic-bezier(0.16,1,0.3,1) ${i * 140}ms, opacity 0.5s ease ${i * 140}ms`,
              }}
            />
          );
        })}

        {ARCHITECTURE.nodes.map((n, i) => {
          const p = POS[n.id];
          const big = n.id === "nyx" || n.id === "result";
          const isCenter = p.x === 200;
          const label = isCenter
            ? { x: p.x + 14, y: p.y + 4, anchor: "start" as const }
            : { x: p.x, y: p.y - 14, anchor: "middle" as const };
          return (
            <g
              key={n.id}
              style={{
                opacity: active ? 1 : 0,
                transform: active ? "scale(1)" : "scale(0.6)",
                transformOrigin: `${p.x}px ${p.y}px`,
                transition: `opacity 0.6s ease ${i * 110}ms, transform 0.6s cubic-bezier(0.16,1,0.3,1) ${i * 110}ms`,
              }}
            >
              <circle cx={p.x} cy={p.y} r={big ? 7 : 5} fill="url(#archNode)" />
              <circle cx={p.x} cy={p.y} r={big ? 7 : 5} fill="none" stroke="#e7e9f5" strokeOpacity="0.35" strokeWidth="1" />
              <text
                x={label.x}
                y={label.y}
                textAnchor={label.anchor}
                fontFamily="var(--font-mono)"
                fontSize="10"
                letterSpacing="0.05em"
                fill="#e7e9f5"
                fillOpacity="0.75"
              >
                {n.label.toUpperCase()}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
