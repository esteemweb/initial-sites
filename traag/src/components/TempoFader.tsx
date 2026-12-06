"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import s from "./tempofader.module.css";

const TOP = 112;
const BOTTOM = 98;

/**
 * A pitch fader on the right edge of wide screens. The cap follows the
 * scroll, and the readout runs her range: 112 bpm at the top of a page,
 * 98 at the bottom. Reading the page slows it down. Decoration only, so
 * it is hidden from assistive tech and lets clicks through.
 */
export default function TempoFader() {
  const path = usePathname();
  const root = useRef<HTMLDivElement>(null);
  const out = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = root.current;
      if (!el) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      el.style.setProperty("--p", p.toFixed(4));
      if (out.current) out.current.textContent = String(Math.round(TOP - p * (TOP - BOTTOM)));
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, [path]);

  return (
    <div ref={root} className={s.fader} aria-hidden="true">
      <span className={`${s.tag} t-record`}>+8</span>
      <div className={s.track}>
        <span className={s.cap} />
      </div>
      <span className={`${s.tag} t-record`}>−8</span>
      <span className={`${s.readout} t-record`}>
        <span ref={out}>{TOP}</span>
        <span className={s.unit}>bpm</span>
      </span>
    </div>
  );
}
