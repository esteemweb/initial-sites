import Image from "next/image";

/* One full-screen scene of the cinematic rail.

   bleed  the photograph fills the screen and the words sit over it
   still  a portrait photograph fills one side, full height, words beside it
   card   an intertitle: words on lacquer, with an optional square inset
          photograph so the screen is not left empty

   The entrance and exit are pure CSS driven by --p / --q (see scenes.ts):
   the photograph opens from a small frame to the full screen as the scene
   arrives, and darkens and lags as it leaves. */

type Variant = "bleed" | "still" | "card";

/* A bleed plate is cropped to the screen, so a 16:9 plate on a tall screen
   needs its height, not its width. Portrait stills fill a column at full
   height on desktop and the whole screen on phones. */
const SIZES: Record<Exclude<Variant, "card">, string> = {
  bleed: "(max-aspect-ratio: 16/9) 215vh, 120vw",
  still: "(min-width: 40rem) and (min-height: 32rem) 62vw, 165vw",
};

export function Scene({
  variant,
  src,
  alt = "",
  flip = false,
  priority = false,
  vtName,
  inset,
  className = "",
  children,
}: {
  variant: Variant;
  src?: string;
  alt?: string;
  /** still only: photograph on the left, words on the right */
  flip?: boolean;
  priority?: boolean;
  vtName?: string;
  /** card only: a square photograph set beside the words */
  inset?: { src: string; alt: string };
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      data-scene
      className={`scene scene-${variant} ${flip ? "scene-flip" : ""} ${className}`}
    >
      {src && variant !== "card" ? (
        <div className="scene-media" style={vtName ? { viewTransitionName: vtName } : undefined}>
          <Image src={src} alt={alt} fill sizes={SIZES[variant]} priority={priority} />
        </div>
      ) : null}
      <div className="scene-content">{children}</div>
      {inset && variant === "card" ? (
        <div className="scene-inset">
          <Image src={inset.src} alt={inset.alt} fill sizes="(min-width: 40rem) 46vh, 80vw" />
        </div>
      ) : null}
    </section>
  );
}
