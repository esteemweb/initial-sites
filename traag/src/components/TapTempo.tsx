"use client";

import { useRef, useState } from "react";
import s from "./taptempo.module.css";

const RESET = 2000; // a gap this long starts a new count
const KEEP = 6; // average over the last six taps

function verdict(bpm: number) {
  if (bpm < 80) return `${bpm}. that's not slow, that's stopped.`;
  if (bpm < 98) return `${bpm}. slower than me. respect.`;
  if (bpm <= 112) return `${bpm}. that's my range. you'd survive the warm-up.`;
  if (bpm <= 130) return `${bpm}. too fast for twelve people at ten o'clock.`;
  return `${bpm}. that's peak time. i turned it down.`;
}

/**
 * Tap a beat, get a tempo. After four taps it reads the bpm, says what
 * she would make of it, and sets --beat on the page, so the wordmark on
 * the home page kicks at your tempo from then on.
 */
export default function TapTempo() {
  const taps = useRef<number[]>([]);
  const btn = useRef<HTMLButtonElement>(null);
  const [bpm, setBpm] = useState<number | null>(null);
  const [count, setCount] = useState(0);
  const [said, setSaid] = useState("");

  const tap = () => {
    const now = performance.now();
    const last = taps.current[taps.current.length - 1];
    if (last === undefined || now - last > RESET) taps.current = [];
    taps.current = [...taps.current, now].slice(-KEEP);
    const n = taps.current.length;
    setCount(n);

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      btn.current?.animate(
        [
          { transform: "scale(0.94)", boxShadow: "0.18em 0.14em 0 var(--ink)" },
          { transform: "none", boxShadow: "0 0 0 transparent" },
        ],
        { duration: 220, easing: "cubic-bezier(0.1, 0.6, 0.3, 1)" },
      );
    }

    if (n < 4) return;
    const t = taps.current;
    const avg = (t[n - 1] - t[0]) / (n - 1);
    const b = Math.round(60000 / avg);
    setBpm(b);
    setSaid(verdict(b));
    const beat = Math.min(1200, Math.max(300, Math.round(avg)));
    document.documentElement.style.setProperty("--beat", `${beat}ms`);
  };

  const counting = count > 0 && count < 4;

  return (
    <div className={s.tap}>
      <button ref={btn} type="button" className={s.pad} onClick={tap}>
        <span className={s.num}>{counting ? count : (bpm ?? "tap")}</span>
        <span className="t-record-label">{bpm && !counting ? "bpm" : "tap the tempo"}</span>
      </button>
      <p className={`${s.said} t-record`} aria-live="polite">
        {said || (counting ? "keep going" : "tap four times. the site follows your beat")}
      </p>
    </div>
  );
}
