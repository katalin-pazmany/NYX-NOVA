"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const LINKS = [
  { href: "/#top", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/#capabilities", label: "Capabilities" },
  { href: "/#work", label: "Work" },
  { href: "/#process", label: "Process" },
  { href: "/#testimonials", label: "Testimonials" },
  { href: "/#contact", label: "Contact" },
];

// Sections tracked for the active-link indicator (top→bottom order).
const SECTIONS = ["top", "about", "capabilities", "work", "process", "testimonials", "contact"];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("top");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      // active = the last section whose top has passed under the nav
      const line = 120;
      let current = "top";
      for (const id of SECTIONS) {
        if (id === "top") continue;
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div className="mx-auto max-w-6xl px-5">
        <nav
          className={`flex items-center justify-between rounded-full px-4 sm:px-5 h-13 glass-nav transition-all duration-500 ${
            scrolled ? "shadow-[0_8px_40px_-12px_rgba(60,40,140,0.5)]" : ""
          }`}
          style={{ height: 52 }}
        >
          <Link href="/#top" className="flex items-center gap-2.5 group">
            <span className="relative inline-flex h-8 w-8 items-center justify-center">
              <svg
                viewBox="0 0 100 100"
                className="relative h-8 w-8"
                aria-hidden="true"
              >
                <defs>
                  <radialGradient id="navWhite" cx="0.5" cy="0.5" r="0.5">
                    <stop offset="0" stopColor="#ffffff" stopOpacity="0.97" />
                    <stop offset="0.5" stopColor="#eaf0ff" stopOpacity="0.42" />
                    <stop offset="0.85" stopColor="#eaf0ff" stopOpacity="0.1" />
                    <stop offset="1" stopColor="#eaf0ff" stopOpacity="0" />
                  </radialGradient>
                  <radialGradient id="navBlue" cx="0.5" cy="0.5" r="0.5">
                    <stop offset="0" stopColor="#4d7bff" stopOpacity="0.92" />
                    <stop offset="0.5" stopColor="#4d7bff" stopOpacity="0.5" />
                    <stop offset="0.85" stopColor="#4d7bff" stopOpacity="0.12" />
                    <stop offset="1" stopColor="#4d7bff" stopOpacity="0" />
                  </radialGradient>
                  <radialGradient id="navPurple" cx="0.5" cy="0.5" r="0.5">
                    <stop offset="0" stopColor="#8b3bff" stopOpacity="0.92" />
                    <stop offset="0.5" stopColor="#8b3bff" stopOpacity="0.5" />
                    <stop offset="0.85" stopColor="#8b3bff" stopOpacity="0.12" />
                    <stop offset="1" stopColor="#8b3bff" stopOpacity="0" />
                  </radialGradient>
                  <radialGradient id="navMag" cx="0.5" cy="0.5" r="0.5">
                    <stop offset="0" stopColor="#b23bff" stopOpacity="0.82" />
                    <stop offset="0.5" stopColor="#b23bff" stopOpacity="0.42" />
                    <stop offset="0.85" stopColor="#b23bff" stopOpacity="0.1" />
                    <stop offset="1" stopColor="#b23bff" stopOpacity="0" />
                  </radialGradient>
                  <filter id="navSoft" x="-40%" y="-40%" width="180%" height="180%">
                    <feGaussianBlur stdDeviation="1.3" />
                  </filter>
                </defs>
                <g filter="url(#navSoft)">
                  <circle cx="50" cy="53" r="54" fill="url(#navPurple)" opacity="0.55" />
                  <circle cx="40" cy="36" r="40" fill="url(#navBlue)" opacity="0.78" />
                  <circle cx="67" cy="57" r="36" fill="url(#navMag)" opacity="0.62" />
                  <circle cx="53" cy="69" r="35" fill="url(#navPurple)" opacity="0.6" />
                  <circle cx="58" cy="38" r="19" fill="url(#navWhite)" opacity="0.45" />
                  <circle cx="38" cy="66" r="24" fill="url(#navWhite)" opacity="0.92" />
                </g>
                <circle cx="50" cy="50" r="24" fill="#05050c" />
              </svg>
            </span>
            <span className="font-display font-bold uppercase tracking-[0.22em] text-lg">
              nyx nova
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-1 text-sm">
            {LINKS.map((l) => {
              const isActive = active === l.href.split("#")[1];
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={isActive ? "true" : undefined}
                  className={`px-3.5 py-2 rounded-full border transition-all duration-300 ${
                    isActive
                      ? "text-white bg-white/10 border-white/20 shadow-[0_2px_16px_-6px_rgba(123,59,255,0.6)]"
                      : "text-white/60 border-transparent hover:text-white hover:bg-white/5"
                  }`}
                >
                  {l.label}
                </Link>
              );
            })}
          </div>

          <Link
            href="/#contact"
            className="pill rounded-full px-4 py-2 text-sm font-medium text-white/90 hover:text-white hover:border-purple-glow/50 transition-colors"
          >
            Let&apos;s talk
          </Link>
        </nav>
      </div>
    </header>
  );
}
