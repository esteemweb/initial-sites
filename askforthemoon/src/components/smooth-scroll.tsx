"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/* The page glides under a mouse wheel instead of jumping a notch at a time,
   so everything tied to scroll (the bars, the rules, the objects, the light
   on the quote) moves continuously with it. Scroll position stays native:
   sticky, scroll-driven CSS and every scrollY reader keep working.

   Mouse and trackpad only. Touch scrolls natively, and reduced motion gets
   plain scrolling. Same-page anchors glide too, then set the hash on arrival
   so :target and focus behave as a normal jump would. */
export function SmoothScroll() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ autoRaf: true, lerp: 0.1, stopInertiaOnNavigate: true });

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>("a[href*='#']");
      if (!a || a.target === "_blank") return;
      const url = new URL(a.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash) return;
      const el = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!el) return;
      e.preventDefault();
      e.stopPropagation();
      const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
      lenis.scrollTo(el, {
        offset: -margin,
        duration: 1.1,
        onComplete: () => {
          // already in place: setting the hash now only marks :target and moves focus
          if (location.hash !== url.hash) location.hash = url.hash;
        },
      });
    };
    window.addEventListener("click", onClick, true);

    return () => {
      window.removeEventListener("click", onClick, true);
      lenis.destroy();
    };
  }, []);

  return null;
}
