"use client";

import { Component, useEffect, useState, type ReactNode } from "react";
import { Canvas } from "@react-three/fiber";
import MorphParticles from "./scene/MorphParticles";
import { useScrollProgress } from "@/lib/useScrollProgress";

/** Thorough check for a genuinely usable WebGL context. Some GPU-disabled
 *  browsers hand back a context object that then fails on real use, so we also
 *  verify it isn't lost and can report a version. */
function webglAvailable() {
  try {
    if (typeof window === "undefined" || !window.WebGLRenderingContext) return false;
    const c = document.createElement("canvas");
    const gl = (c.getContext("webgl2") ||
      c.getContext("webgl") ||
      c.getContext("experimental-webgl")) as WebGLRenderingContext | null;
    if (!gl || typeof gl.getParameter !== "function") return false;
    if (gl.isContextLost && gl.isContextLost()) return false;
    const ver = gl.getParameter(gl.VERSION);
    return typeof ver === "string" && ver.length > 0;
  } catch {
    return false;
  }
}

/** Catches any synchronous throw from the Canvas subtree and shows the fallback. */
class GLBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

// Static fallback: an eclipse-like glow so the page still looks intentional
// when WebGL is unavailable (GPU / hardware acceleration disabled).
function Fallback() {
  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none"
      aria-hidden="true"
      style={{
        background:
          "radial-gradient(closest-side at 50% 46%, rgba(123,59,255,0.28), rgba(77,123,255,0.16) 45%, rgba(4,4,10,0) 72%)",
      }}
    />
  );
}

/**
 * Fixed, full-viewport WebGL layer behind all page content. Renders the
 * morphing particle field, adapting particle count to the device, and falls
 * back to a static CSS glow if WebGL can't be created.
 */
export default function ParticleField() {
  const progress = useScrollProgress();
  const [count, setCount] = useState(0);
  const [webgl, setWebgl] = useState<boolean | null>(null);

  useEffect(() => {
    const ok = webglAvailable();
    setWebgl(ok);
    if (!ok) return;

    // Safety net: if the renderer still fails asynchronously, drop to fallback.
    const onReject = (e: PromiseRejectionEvent) => {
      const msg = String(e?.reason?.message ?? e?.reason ?? "");
      if (/webgl|context/i.test(msg)) {
        setWebgl(false);
        e.preventDefault();
      }
    };
    window.addEventListener("unhandledrejection", onReject);

    const w = window.innerWidth;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let c = 6000;
    if (w < 640) c = 2600;
    else if (w < 1024) c = 4200;
    if (dpr < 1.5 && w >= 1024) c = 5200;
    setCount(c);

    return () => window.removeEventListener("unhandledrejection", onReject);
  }, []);

  if (webgl === false) return <Fallback />;

  return (
    <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true">
      {webgl && count > 0 && (
        <GLBoundary fallback={<Fallback />}>
          <Canvas
            camera={{ position: [0, 0, 8], fov: 55 }}
            dpr={[1, 2]}
            gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          >
            <MorphParticles count={count} progress={progress} />
          </Canvas>
        </GLBoundary>
      )}
    </div>
  );
}
