"use client";

import { useEffect, ViewTransition } from "react";
import { usePathname } from "next/navigation";

/* Page transition (design-system §6, amendment 6 Dec 2026). The animation is
   on the root snapshot in globals.css, because the root is what's on screen:
   the page being left recedes from the middle of the view, wherever it was
   scrolled. This boundary only tells React that a route change is one: it is
   keyed on the path, so it remounts on every navigation and on nothing else
   (hash links, the booking flow's query steps and the lightbox don't touch
   it). It needs a box to snapshot, hence the 1px marker.

   React drops the root snapshot when nothing inside a <ViewTransition>
   changed, unless <html> carries an inline view-transition-name: setting it
   is what keeps the full-page slide. */
export function PageTransition() {
  const pathname = usePathname();
  useEffect(() => {
    document.documentElement.style.viewTransitionName = "root";
  }, []);
  return (
    <ViewTransition key={pathname} enter="page-marker" exit="page-marker" default="none">
      <div aria-hidden className="page-transition-marker" />
    </ViewTransition>
  );
}
