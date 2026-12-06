"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/* Smooth wheel scrolling (design-system §6, amendment 6 Dec 2026; user:
   "make it smooth"). A mouse wheel moves the page in ~100px jumps, and the
   home page's scroll-driven sheet jumped with it. This eases the page
   towards where the wheel says instead, the way Lenis does, in ~60 lines and
   no dependency.

   Mouse and trackpad only: touch screens keep their own native scrolling,
   and reduced motion keeps the browser's. Left alone: ctrl/pinch zoom,
   sideways scrolling, anything inside an element that scrolls by itself,
   and the page while an overlay has locked it (menu, lightbox). Any other
   scroll (keyboard, scrollbar, links to a section, a page change) takes
   over at once; the easing picks up from there. */

const EASE = 0.14; // share of the remaining distance per 60 fps frame
const LINE = 16; // px per wheel "line" (Firefox)

function scrollsItself(el: Element | null, dy: number) {
  for (let n = el; n && n !== document.body && n !== document.documentElement; n = n.parentElement) {
    const oy = getComputedStyle(n).overflowY;
    if ((oy === "auto" || oy === "scroll") && n.scrollHeight > n.clientHeight) {
      if (dy < 0 ? n.scrollTop > 0 : n.scrollTop + n.clientHeight < n.scrollHeight - 1) return true;
    }
  }
  return false;
}

export function SmoothWheel() {
  const pathname = usePathname();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const root = document.documentElement;
    let target = scrollY;
    let current = scrollY;
    let raf = 0;
    let last = 0;

    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      last = 0;
    };
    const step = (now: number) => {
      // someone else moved the page (keyboard, scrollbar, a link): let them
      if (Math.abs(scrollY - current) > 2) {
        target = current = scrollY;
        stop();
        return;
      }
      const dt = last ? Math.min(3, (now - last) / (1000 / 60)) : 1;
      last = now;
      current += (target - current) * (1 - Math.pow(1 - EASE, dt));
      if (Math.abs(target - current) < 0.5) current = target;
      window.scrollTo({ top: current, behavior: "instant" });
      current = scrollY; // what the browser actually did (rounding, limits)
      if (Math.abs(target - current) < 0.5) stop();
      else raf = requestAnimationFrame(step);
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.defaultPrevented) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (root.style.overflow === "hidden") return;
      const unit = e.deltaMode === 1 ? LINE : e.deltaMode === 2 ? innerHeight : 1;
      const dy = e.deltaY * unit;
      if (scrollsItself(e.target as Element, dy)) return;
      e.preventDefault();
      if (!raf) target = current = scrollY;
      target = Math.max(0, Math.min(root.scrollHeight - innerHeight, target + dy));
      if (!raf) raf = requestAnimationFrame(step);
    };

    addEventListener("wheel", onWheel, { passive: false });
    return () => {
      removeEventListener("wheel", onWheel);
      stop();
    };
  }, [pathname]);

  return null;
}
