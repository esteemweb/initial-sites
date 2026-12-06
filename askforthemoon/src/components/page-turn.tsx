import { ViewTransition, type ReactNode } from "react";

/* Moving between the book and chapter one turns the page: the old one lifts
   and goes, the new one settles. Only on client navigation (never on a
   first load, where the moon intro has the stage); the header and margins cut
   straight across. Timing and reduced motion live in globals.css. */
export function PageTurn({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      {children}
    </ViewTransition>
  );
}
