"use client";

import { useEffect, useRef } from "react";

/* The lamp in the room: on the cover, the join follows the pointer a little,
   so the light slides across the title and every letter it passes inverts.
   It eases toward the pointer and back to 58% when the pointer leaves. Only
   with a mouse, never with reduced motion; it runs only while it is moving. */
const REST = 58;
const REACH = 4; // ± percent of the width

export function HeroLight() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const split = ref.current?.closest("section")?.querySelector<HTMLElement>(".split.hero");
    if (!split) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || calm.matches) return;

    let target = REST;
    let cur = REST;
    let raf = 0;
    const draw = () => {
      cur += (target - cur) * 0.1;
      if (Math.abs(target - cur) < 0.02) cur = target;
      const dpr = window.devicePixelRatio || 1;
      const px = Math.round(split.getBoundingClientRect().width * (cur / 100) * dpr) / dpr;
      split.style.setProperty("--at-px", `${px}px`);
      raf = cur === target ? 0 : requestAnimationFrame(draw);
    };
    const go = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };
    const move = (e: PointerEvent) => {
      const r = split.getBoundingClientRect();
      const x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
      target = REST + (x - 0.5) * 2 * REACH;
      go();
    };
    const leave = () => {
      target = REST;
      go();
    };
    split.addEventListener("pointermove", move);
    split.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      split.removeEventListener("pointermove", move);
      split.removeEventListener("pointerleave", leave);
    };
  }, []);

  return <span ref={ref} hidden />;
}
