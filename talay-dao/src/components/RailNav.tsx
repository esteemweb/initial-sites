"use client";

import { usePathname } from "next/navigation";
import { ENQUIRE_EVENT } from "@/components/Booking";

/* The rail's two controls: the hamburger opens the chapter list, and the
   contact tab opens the enquiry dialog, which is the only way to reach the
   house. The list is a native popover, so it sits in the top layer (clear of
   the transformed track) and gets Esc and click-outside dismissal for free. */

const CHAPTERS = [
  { href: "/", label: "The story" },
  { href: "/villas", label: "The villas" },
  { href: "/gallery", label: "Gallery" },
];

export function RailMenu() {
  const pathname = usePathname();

  return (
    <>
      <button
        type="button"
        popoverTarget="site-menu"
        aria-label="Chapters"
        className="rail-control pointer-events-auto flex h-11 w-11 items-center justify-center"
      >
        <span aria-hidden="true" className="hamburger-mark" />
      </button>

      <nav id="site-menu" popover="auto" aria-label="Chapters" className="site-menu">
        <ul>
          {CHAPTERS.map(({ href, label }) => (
            <li key={href}>
              <a
                href={href}
                aria-current={pathname === href ? "page" : undefined}
                className="site-menu-link"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}

export function ContactTab() {
  return (
    <button
      type="button"
      onClick={() => document.dispatchEvent(new Event(ENQUIRE_EVENT))}
      className="rail-control contact-tab pointer-events-auto font-sans text-label uppercase"
    >
      Contact
    </button>
  );
}
