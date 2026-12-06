"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const KICK_DELAY = 2550; // the wordmark's first kick, ms after the loader starts
const FIRST = 1350; // nothing lands before the first letter slams

/** The beat length in ms, from --beat (tap tempo can change it). */
function beatMs() {
  const v = getComputedStyle(document.documentElement).getPropertyValue("--beat").trim();
  const n = parseFloat(v);
  return n > 0 ? (v.endsWith("ms") || !v.endsWith("s") ? n : n * 1000) : 600;
}

/**
 * The page's beat clock: the moment the wordmark kicks, then every beat
 * after it. Read from the kick itself when the hero is on the page (it
 * restarts after pause), otherwise from the loader, which runs once per
 * full load on every page and shares the same start.
 */
function grid(): { origin: number; start: number } | null {
  const kick = document
    .querySelector("[data-hero] h1 > span")
    ?.getAnimations()
    .find((a) => a instanceof CSSAnimation && a.animationName.includes("kick"));
  if (kick?.startTime != null) {
    const delay = Number(kick.effect?.getTiming().delay ?? 0);
    const origin = Number(kick.startTime) + delay;
    return { origin, start: origin - (KICK_DELAY - FIRST) };
  }
  const loader = document.querySelector(".loader")?.getAnimations()[0];
  if (loader?.startTime != null) {
    const t0 = Number(loader.startTime);
    return { origin: t0 + KICK_DELAY, start: t0 + FIRST };
  }
  return null;
}

/**
 * Marks [data-reveal] elements with data-in the first time they enter the
 * viewport, then stops watching them, so nothing re-animates on scroll
 * back. On first load, whatever is on screen while the loader lifts lands
 * on the wordmark's beat; after that, entrances follow the scroll at once.
 * Photographs do not use this: CSS scrubs them with the scroll. The motion itself is
 * CSS, and only exists when <html> carries data-motion, which an inline
 * script sets before first paint unless the visitor prefers reduced
 * motion. No script, no motion: everything is simply there.
 */
export default function Reveal() {
  const path = usePathname();

  useEffect(() => {
    document.documentElement.setAttribute("data-reveal-ready", "");
    if (!document.documentElement.hasAttribute("data-motion")) return;

    // elements waiting for the same beat go together
    const queued = new Map<number, HTMLElement[]>();
    const timers: number[] = [];
    const land = (el: HTMLElement) => {
      const now = document.timeline.currentTime;
      const g = grid();
      if (now == null || !g) {
        el.dataset.in = "";
        return;
      }
      const t = Number(now);
      // after the loader, entrances follow the scroll with no wait at all;
      // only the ones already on screen while it lifts are held, and land
      // on the wordmark's beats
      if (t >= g.start) {
        el.dataset.in = "";
        return;
      }
      const beat = beatMs();
      const tick = g.origin + Math.ceil((g.start - g.origin - 16) / beat) * beat;
      const group = queued.get(tick);
      if (group) {
        group.push(el);
        return;
      }
      queued.set(tick, [el]);
      timers.push(
        window.setTimeout(
          () => {
            for (const x of queued.get(tick) ?? []) x.dataset.in = "";
            queued.delete(tick);
          },
          Math.max(0, tick - t),
        ),
      );
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          // in view, or already scrolled past (a fast fling can skip
          // every frame in which it was on screen)
          if (!e.isIntersecting && e.boundingClientRect.top > 0) continue;
          io.unobserve(e.target);
          land(e.target as HTMLElement);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    const watch = () =>
      document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-in])").forEach((el) => io.observe(el));
    const raf = requestAnimationFrame(watch);
    // content that arrives after the first paint (client navigation, lists
    // that re-sort on the visitor's clock) is picked up too
    // the hero swaps portraits every 5.2s; those changes are not content
    const mo = new MutationObserver((muts) => {
      if (muts.some((m) => !(m.target as Element).closest?.("[data-hero]"))) watch();
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      cancelAnimationFrame(raf);
      timers.forEach((t) => window.clearTimeout(t));
      // anything still waiting for its beat lands now rather than never
      for (const group of queued.values()) for (const x of group) x.dataset.in = "";
      mo.disconnect();
      io.disconnect();
    };
  }, [path]);

  return null;
}
