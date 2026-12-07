"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/* Inertial scroll for mouse and trackpad. The rail turns each wheel notch
   into sideways travel, and without easing that travel arrives in hard
   steps. Touch screens keep native scrolling, and reduced motion turns it off. */

let instance: Lenis | null = null;

/** Jump without easing, for focus moves that must land at once. */
export function jumpTo(top: number) {
  if (instance) instance.scrollTo(top, { immediate: true, force: true });
  else window.scrollTo({ top, behavior: "instant" });
}

export function SmoothScroll() {
  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    const root = document.documentElement;
    const lenis = new Lenis({
      lerp: 0.09,
      autoRaf: true,
      // Dialogs and the chapter menu scroll themselves.
      prevent: (node) => node instanceof Element && !!node.closest("dialog, [popover]"),
    });
    instance = lenis;

    /* Shared speed signal: media lean against the direction of travel and
       settle when the page stops. */
    lenis.on("scroll", (l: Lenis) => {
      const v = Math.max(-1, Math.min(1, l.velocity / 60));
      root.style.setProperty("--vel", v.toFixed(3));
    });

    /* A modal dialog locks the page; Lenis would otherwise keep moving the
       window underneath it. */
    const sync = () => {
      if (document.querySelector("dialog[open]")) lenis.stop();
      else lenis.start();
    };
    const mo = new MutationObserver(sync);
    mo.observe(document.body, { subtree: true, attributes: true, attributeFilter: ["open"] });

    return () => {
      mo.disconnect();
      lenis.destroy();
      instance = null;
      root.style.removeProperty("--vel");
    };
  }, []);

  return null;
}
