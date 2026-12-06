"use client";

import { useEffect, useRef, useState } from "react";
import { book, log } from "@/lib/content";
import { LogLine } from "./log-line";

/* The line that sells it, with a silence in the middle. The second sentence
   waits a few seconds after the first is in view — long enough to be felt. */
export function PauseLine() {
  const ref = useRef<HTMLElement>(null);
  const [state, setState] = useState<"shown" | "waiting">("shown");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.6) return; // already reached: don't hide it
    setState("waiting");
    let timer: number | undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          timer = window.setTimeout(() => setState("shown"), 3200);
          io.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <section ref={ref} className="section on-night rule-t pause" data-state={state} data-at="0" aria-label="The book, in two sentences">
      <LogLine entry={log.pause} onRule />
      <CoverMoon />
      <p className="say-xl">{book.sellingLine[0]}</p>
      <p className="say-xl second">{book.sellingLine[1]}</p>
    </section>
  );
}

/* The cover's moon: the disc blacked out, a thin crescent left lit. The red
   strike lands with the second sentence, as MOON is struck on the cover. */
function CoverMoon() {
  return (
    <svg className="pause-moon" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <defs>
        <mask id="pause-crescent">
          <circle cx="50" cy="50" r="46" fill="#fff" />
          <circle cx="39" cy="47" r="45" fill="#000" />
        </mask>
      </defs>
      <circle className="pm-disc" cx="50" cy="50" r="46" />
      <circle className="pm-lit" cx="50" cy="50" r="46" mask="url(#pause-crescent)" />
      <rect className="pm-strike" x="-4" y="55" width="108" height="5" />
    </svg>
  );
}
