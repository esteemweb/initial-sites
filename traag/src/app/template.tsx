import { ViewTransition } from "react";

// Templates remount on every navigation, so this wrapper exits with the
// old page and enters with the new one. The wipe itself is in globals.css.
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      {children}
    </ViewTransition>
  );
}
