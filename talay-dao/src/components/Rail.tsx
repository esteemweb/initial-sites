"use client";

import { useEffect, useRef } from "react";
import { recheckReveals } from "@/components/revealRegistry";
import { jumpTo } from "@/components/SmoothScroll";
import { collectScenes, updateScenes } from "@/components/scenes";

/* Horizontal filmstrip — refs/tandjung-sari §2.

   The reference lays its panels in a flex row 15,993.6px wide (11.11
   viewport-widths at 1440) and moves it sideways. Below its mobile
   breakpoint the same track becomes `display: block` and the page reverts
   to a conventional vertical scroll — so touch users never meet the
   horizontal mechanic at all. Both behaviours are reproduced here.

   MECHANISM — deliberately not the reference's.
   The reference hijacks the wheel. The autopsy flagged that as a weakness:
   no native scrollbar, no keyboard paging, no position feedback across an
   11-viewport document, and nothing for `prefers-reduced-motion` to fall
   back to. Instead this uses the sticky-track technique: a tall spacer
   drives ordinary vertical scrolling, and a sticky viewport translates the
   row horizontally in proportion. The result on screen is the same
   filmstrip; the scrollbar, keyboard, trackpad and reduced-motion
   behaviour all stay native.

   The spacer's height equals the horizontal distance to travel, so one
   pixel of wheel movement is one pixel of sideways travel — the motion
   reads 1:1 rather than geared. */

export function Rail({ children }: { children: React.ReactNode }) {
  const spacer = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sp = spacer.current;
    const tr = track.current;
    if (!sp || !tr) return;

    /* The height floor keeps landscape phones in vertical mode: a 390px-tall
       panel cannot hold the hero ring. */
    const mq = window.matchMedia("(min-width: 40rem) and (min-height: 32rem)");
    const root = document.documentElement;
    let distance = 0;
    let frame = 0;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scenes = () => {
      if (!still) updateScenes();
    };
    collectScenes();

    const layout = () => {
      if (!mq.matches) {
        /* Vertical mode: hand the page back to normal flow. */
        sp.style.height = "";
        tr.style.transform = "";
        root.dataset.rail = "off";
        root.style.removeProperty("--rail-vw");
        distance = 0;
        scenes();
        recheckReveals();
        return;
      }
      root.dataset.rail = "on";
      /* clientWidth, not innerWidth or 100vw: both of those include a classic
         scrollbar, which left the last panel 17px under it on Windows. */
      const visible = root.clientWidth;
      root.style.setProperty("--rail-vw", `${visible}px`);
      distance = Math.max(0, tr.scrollWidth - visible);
      /* Vertical room to travel == horizontal distance, so scrolling is 1:1. */
      sp.style.height = `${distance + window.innerHeight}px`;
      update();
      scenes();
      recheckReveals();
    };

    /* Tabbing to a control in an off-screen panel: bring its panel into view
       through the page scroll, which is the only thing that moves the track.
       The viewport is overflow: clip, so the browser cannot scroll it
       sideways on its own and desync the transform. */
    const onFocusIn = (e: FocusEvent) => {
      if (distance <= 0 || !(e.target instanceof HTMLElement)) return;
      const cw = root.clientWidth;
      const r = e.target.getBoundingClientRect();
      if (r.left >= 0 && r.right <= cw) return;
      /* Centre the whole panel when it fits; in a panel wider than the
         screen, bring the control itself in from the left. */
      const panel = e.target.closest<HTMLElement>(".rail-track > section");
      const target =
        panel && panel.offsetWidth <= cw
          ? panel.offsetLeft - (cw - panel.offsetWidth) / 2
          : r.left - tr.getBoundingClientRect().left - cw / 4;
      jumpTo(sp.offsetTop + Math.min(distance, Math.max(0, target)));
      /* Move the track now rather than on the next frame, so the reveal
         check measures the panel where it has landed. */
      update();
      scenes();
      recheckReveals();
    };

    const update = () => {
      if (distance <= 0) return;
      const top = sp.offsetTop;
      const progress = Math.min(
        1,
        Math.max(0, (window.scrollY - top) / distance),
      );
      tr.style.transform = `translate3d(${-(progress * distance).toFixed(2)}px, 0, 0)`;
      root.style.setProperty("--rail-progress", progress.toFixed(4));
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        update();
        scenes();
        /* The reveal check on the scroll event measured the track before
           this frame moved it, so a jump left on-screen panels hidden. */
        recheckReveals();
      });
    };

    layout();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", layout);
    mq.addEventListener("change", layout);
    tr.addEventListener("focusin", onFocusIn);

    /* Panel widths depend on fonts and images settling. */
    const ro = new ResizeObserver(layout);
    ro.observe(tr);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", layout);
      mq.removeEventListener("change", layout);
      tr.removeEventListener("focusin", onFocusIn);
      ro.disconnect();
      delete root.dataset.rail;
      root.style.removeProperty("--rail-vw");
      root.style.removeProperty("--rail-progress");
    };
  }, []);

  return (
    <div ref={spacer} className="rail-spacer">
      <div className="rail-viewport">
        <div ref={track} className="rail-track">
          {children}
        </div>
      </div>
    </div>
  );
}
