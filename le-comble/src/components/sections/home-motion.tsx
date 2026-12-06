"use client";

import { useEffect, useLayoutEffect } from "react";

/* Home motion (design-system §6, amendment 6 Dec 2026). Two small jobs; all
   the movement itself is CSS (globals.css, "Home motion").

   1. Reveals. Each home section unrolls once, the first time a sixth of it
      is on screen: <html> gets `motion-ready` (only then are sections held
      back, so without JavaScript nothing is hidden), and each section gets
      `in`. Sections already on screen get `in` in the same frame, so a
      reload halfway down never blinks.
   2. The sheet. Navette slides over the pinned hero on a solid sheet of
      velvet. The page's velvet is tiled from the top of the document (and
      the liquid cloth samples it the same way), so the sheet's tile is
      shifted to line up with it: when the sheet goes clear, nothing moves.
      The animations are attached only while the sheet crosses the screen;
      once it covers the hero, the hero is hidden and stops (video, ribbon,
      dot, turning word), and plays again when uncovered.

   Off for reduced motion: CSS never holds anything back then. */

const TILE = 480; // --silk-size
const SETTLED = 1600; // ms: the longest reveal (delay + duration), then the jelly field re-measures

export function HomeMotion() {
  useLayoutEffect(() => {
    const root = document.documentElement;
    const sections = [...document.querySelectorAll<HTMLElement>(".home-motion section")];
    for (const s of sections) {
      const r = s.getBoundingClientRect();
      if (r.top < innerHeight && r.bottom > 0) s.classList.add("in");
    }
    root.classList.add("motion-ready");

    // revealed text has moved into place: let the jelly field measure it again
    let settle = 0;
    const settled = () => {
      clearTimeout(settle);
      settle = window.setTimeout(() => dispatchEvent(new Event("jelly:measure")), SETTLED);
    };
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("in");
          io.unobserve(e.target);
          settled();
        }
      },
      { rootMargin: "0px 0px -16% 0px" },
    );
    for (const s of sections) if (!s.classList.contains("in")) io.observe(s);

    return () => {
      io.disconnect();
      clearTimeout(settle);
      root.classList.remove("motion-ready");
    };
  }, []);

  useEffect(() => {
    const sheet = document.querySelector<HTMLElement>(".home-motion .sheet");
    const hero = document.querySelector<HTMLElement>(".hero-stack > section");
    const header = document.querySelector<HTMLElement>("header");
    if (!sheet || !hero) return;
    const align = () => {
      const top = sheet.getBoundingClientRect().top + scrollY;
      sheet.style.setProperty("--sheet-tile-y", `${-(top % TILE)}px`);
      // the hero pins under the header, or, when it is taller than the
      // screen (short phones), once its bottom reaches the bottom of the
      // screen, so its booking buttons are always seen before the sheet comes
      const below = header?.offsetHeight ?? 0;
      hero.style.setProperty("--hero-pin", `${Math.min(below, innerHeight - hero.offsetHeight)}px`);
    };
    align();
    const ro = new ResizeObserver(align);
    ro.observe(document.body);
    addEventListener("resize", align);

    // The handover's state, on .hero-stack[data-sheet]. Measured (6 Dec
    // 2026): scroll-driven animations left attached, and the hero's endless
    // ribbon, dot and turning word running under the sheet, made every
    // frame of the whole page a full main-thread frame. So:
    //   before: the sheet is not near yet, nothing is attached;
    //   live:   the sheet is crossing the screen, the animations follow it;
    //   done:   the sheet has covered the hero: the hero is hidden and
    //           everything in it stops (its video too, until uncovered).
    const stack = hero.parentElement!;
    const video = hero.querySelector("video");
    let held = false;
    // Worked out from the sheet's own position each time one of three
    // observers fires: near the screen, across the top strip (the top 1%),
    // and anywhere below that strip. Between them, any jump (a link, Back,
    // the Home key) crosses at least one edge, so the state is never stale.
    const update = (entries: IntersectionObserverEntry[]) => {
      const r = entries[entries.length - 1].boundingClientRect;
      const covered = r.top <= innerHeight * 0.01;
      const near = r.top < innerHeight * 1.25 && r.bottom > 0;
      stack.dataset.sheet = covered ? "done" : near ? "live" : "before";
      if (!video) return;
      if (covered && !video.paused) {
        held = true;
        video.pause();
      } else if (!covered && held) {
        held = false;
        video.play().catch(() => {});
      }
    };
    const observers = [
      { rootMargin: "0px 0px 25% 0px" },
      { rootMargin: "0px 0px -99% 0px" },
      { rootMargin: "-1% 0px 100000px 0px" },
    ].map((o) => new IntersectionObserver(update, o));
    for (const o of observers) o.observe(sheet);
    return () => {
      ro.disconnect();
      for (const o of observers) o.disconnect();
      delete stack.dataset.sheet;
      removeEventListener("resize", align);
    };
  }, []);

  return null;
}
