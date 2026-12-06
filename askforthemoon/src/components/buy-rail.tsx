"use client";

import { useEffect, useRef, useState } from "react";
import { litPath, RING_PATH } from "./moon";
import { worldAt } from "@/lib/worlds";

/* A way to buy that is always near and never in front. Desktop: a vertical
   rail in the left margin, mirroring the moon on the right, inking itself for
   the ground beneath. Below 1024: a bar along the bottom (the page reserves its
   height so nothing rests under it). Both appear after the first screen and
   step aside while the buy section itself is on screen. */
export function BuyRail() {
  const [show, setShow] = useState(false);
  const [leftLit, setLeftLit] = useState(false);
  /* progress changes every scroll frame: written to the DOM, not to state */
  const barMoon = useRef<HTMLSpanElement>(null);
  const barLit = useRef<SVGPathElement>(null);

  useEffect(() => {
    let buyInView = false;
    const buy = document.getElementById("buy");
    const io = buy
      ? new IntersectionObserver(([e]) => {
          buyInView = e.isIntersecting;
          update();
        }, { threshold: 0.15 })
      : null;
    if (buy && io) io.observe(buy);

    let raf = 0;
    let lastP = -1;
    function update() {
      setShow(window.scrollY > window.innerHeight * 0.8 && !buyInView);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.round(Math.min(1, Math.max(0, window.scrollY / max)) * 200) / 200 : 1;
      if (p !== lastP && barMoon.current) {
        lastP = p;
        barLit.current?.setAttribute("d", litPath(p));
        barMoon.current.setAttribute("aria-valuenow", String(Math.round(p * 100)));
        barMoon.current.setAttribute("aria-valuetext", `${Math.round(p * 100)}% read`);
      }
      const at = worldAt(window.scrollY + window.innerHeight / 2);
      setLeftLit(at > 0); // any join > 0 leaves page at the left edge
    }
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      io?.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <>
      <a
        href="#buy"
        className="buy-rail label"
        data-show={show}
        data-ground={leftLit ? "page" : "night"}
        aria-label="Buy the hardback, £18.99"
        inert={!show}
      >
        Buy the hardback · £18.99
      </a>
      <div className="buy-bar" data-show={show} inert={!show}>
        {/* below 1024 the progress moon lives here, clear of every line of text */}
        <span
          ref={barMoon}
          className="bar-moon"
          role="progressbar"
          aria-label="Reading progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={0}
          aria-valuetext="0% read"
        >
          <svg width={20} height={20} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d={RING_PATH} fill="currentColor" fillRule="evenodd" />
            <path ref={barLit} d="" fill="currentColor" />
          </svg>
        </span>
        <span className="label mr-auto">Hardback · £18.99</span>
        <a href="#buy" className="btn">
          Buy
        </a>
      </div>
    </>
  );
}
