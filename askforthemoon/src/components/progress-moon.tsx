"use client";

import { useEffect, useRef } from "react";
import { litPath, RING_PATH } from "./moon";
import { worldAt } from "@/lib/worlds";

/* A single moon in the right margin that waxes, new to full, as you read down.
   It takes its ink from the world beneath it (sections carry data-at: 100 is
   page, anything less leaves night at the right edge).

   Scroll never goes through React: one rAF per scroll writes the lit path,
   the ground and the aria values straight to the DOM, and only when they
   change. */
export function ProgressMoon() {
  const box = useRef<HTMLDivElement>(null);
  const lit = useRef<SVGPathElement>(null);

  useEffect(() => {
    let raf = 0;
    let lastP = -1;
    let lastGround = "";
    const update = () => {
      raf = 0;
      const el = box.current;
      if (!el) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      // half-percent steps: smooth enough to wax, few enough to skip most writes
      const p = max > 0 ? Math.round(Math.min(1, Math.max(0, window.scrollY / max)) * 200) / 200 : 1;
      if (p !== lastP) {
        lastP = p;
        lit.current?.setAttribute("d", litPath(p));
        const pct = Math.round(p * 100);
        el.setAttribute("aria-valuenow", String(pct));
        el.setAttribute("aria-valuetext", `${pct}% read`);
      }
      const ground = worldAt(window.scrollY + window.innerHeight / 2) >= 100 ? "page" : "night";
      if (ground !== lastGround) {
        lastGround = ground;
        el.dataset.ground = ground;
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      ref={box}
      className="progress-moon"
      data-ground="night"
      role="progressbar"
      aria-label="Reading progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={0}
      aria-valuetext="0% read"
    >
      <svg width={24} height={24} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d={RING_PATH} fill="currentColor" fillRule="evenodd" />
        <path ref={lit} d="" fill="currentColor" />
      </svg>
    </div>
  );
}
