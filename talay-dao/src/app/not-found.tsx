import type { Metadata } from "next";
import { SiteChrome } from "@/components/SiteChrome";

export const metadata: Metadata = {
  title: "Page not found · Talay Dao",
};

export default function NotFound() {
  return (
    <>
      <main id="main" className="ps-rail md:ps-rail flex min-h-dvh flex-col justify-center pe-gutter-sm py-gutter md:pe-gutter">
        <p className="font-sans text-label uppercase text-ink-soft">404</p>
        <h1 className="mt-cluster-eyebrow font-display text-display">
          Nothing is moored here.
        </h1>
        <p className="mt-cluster-heading max-w-prose text-body-lg">
          The page you asked for does not exist, or has moved.
        </p>
        <p className="mt-md">
          <a href="/" className="link-wipe font-sans text-label uppercase text-accent">
            Back to the story
          </a>
        </p>
      </main>
      <SiteChrome />
    </>
  );
}
