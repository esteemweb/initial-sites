import type { Metadata } from "next";
import { SplitText } from "@/components/SplitText";
import { Scene } from "@/components/Scene";
import { Rail } from "@/components/Rail";
import { SiteChrome } from "@/components/SiteChrome";

/* The Villas — the second chapter.

   Built entirely from the existing tokens: this page required NO new token,
   which is the signal the system generalised rather than fitting only the
   page it was authored against (design-system.md §8).

   Copy SHAPE follows the homepage: plain descriptive names in the reference's
   register (its own list reads "Village Bungalow", "Beachfront Bungalow"),
   one factual line each, third person, no marketing adjectives, no CTAs. */

export const metadata: Metadata = {
  title: "The Villas — Talay Dao",
  description:
    "Twelve villas set along a single tideline on Koh Yao Noi, none of them within sight of another.",
};

/* Hoisted: static content, rebuilt on every render otherwise
   (audit finding, rendering-hoist-jsx). */
const VILLAS = [
  { n: "01", name: "North Rocks", src: "/images/villas/north-rocks.jpg", alt: "A thatched teak villa tucked between huge granite boulders above the bay, limestone islands in the haze.", line: "The furthest north, set against the boulders that close the bay. Shaded until eleven." },
  { n: "02", name: "Casuarina", src: "/images/villas/casuarina.jpg", alt: "A timber deck with casuarina trunks rising straight through it, under a thatched roof cut around them.", line: "Built around two existing trees rather than clearing them. The roof is cut to fit." },
  { n: "03", name: "The Boathouse", src: "/images/villas/the-boathouse.jpg", alt: "An old timber boathouse on stilts over clear shallows, seen past the bow of a moored longtail boat.", line: "The oldest structure on the land, and the only one not built by the family." },
  { n: "04", name: "Low Tide", src: "/images/villas/low-tide.jpg", alt: "A villa on posts at the water's edge, its wooden steps running down into the sea.", line: "Sits closest to the water. At spring tides the steps are in the sea." },
  { n: "05", name: "Pandanus", src: "/images/villas/pandanus.jpg", alt: "A small timber villa half hidden behind dense pandanus plants, a sliver of sea beyond.", line: "Screened on three sides by planting that was already there in 1987." },
  { n: "06", name: "The Long Room", src: "/images/villas/the-long-room.jpg", alt: "A long, low timber room with its doors open, the sea visible straight through it.", line: "One room, eleven metres end to end, with doors on both long walls." },
  { n: "07", name: "Mangrove", src: "/images/villas/mangrove.jpg", alt: "A villa deck on posts above a green tidal creek, framed by arching mangrove roots.", line: "Backs onto the tidal creek. The water arrives under the deck twice a day." },
  { n: "08", name: "Driftwood", src: "/images/villas/driftwood.jpg", alt: "A villa framed in heavy, salt-bleached jetty timbers with old bolt holes, on a sandy beach.", line: "Framed in timber recovered from the old jetty when it was replaced." },
  { n: "09", name: "South Point", src: "/images/villas/south-point.jpg", alt: "A villa veranda on the headland rocks, facing the sun setting behind a limestone island.", line: "The last villa before the headland, and the only one that sees the sunset whole." },
  { n: "10", name: "The Kiln", src: "/images/villas/the-kiln.jpg", alt: "A villa on an old pale stone floor beside a ruined rubble wall from the lime kiln.", line: "Stands where the lime kiln stood. The original floor was kept and levelled." },
  { n: "11", name: "Sandbar", src: "/images/villas/sandbar.jpg", alt: "The view from a thatched veranda down a long sandbar running out toward a limestone island.", line: "Looks straight down the sandbar that appears for four hours either side of low water." },
  { n: "12", name: "Night Water", src: "/images/villas/night-water.jpg", alt: "A dark villa at dusk with one lamp lit, faint blue plankton glowing in the water below the deck.", line: "The darkest of the twelve, and the one the plankton reaches first." },
] as const;

export default function Villas() {
  return (
    <>
      <main id="main">
        <Rail>
          <Scene
            variant="bleed"
            src="/images/villa-terrace-morning.jpg"
            alt="An empty timber villa terrace in the morning, framed by a weathered teak post."
            vtName="gate-villas"
            priority
          >
            <p className="scene-eyebrow">Chapter two</p>
            <SplitText as="h1" className="scene-title" text="The Villas" />
          </Scene>

          <Scene variant="card" inset={{ src: "/images/gallery/carved-doorway.jpg", alt: "A carved teak doorway opening onto a bright courtyard." }}>
            <SplitText as="p" className="scene-numeral" text="Twelve" />
            <p className="scene-body">
              They were built over nineteen years, one at a time, as the family
              could afford them. Nothing was demolished to make room for any of
              them, which is why no two share a plan and why the numbering runs
              along the shore rather than in the order they were finished.
            </p>
            <p className="scene-eyebrow">North to south, about nine minutes end to end</p>
          </Scene>

          {/* Not links: per-villa pages are not built, and the navigation
              model forbids linking to a route that does not exist. */}
          {VILLAS.map((villa, i) => (
            <Scene key={villa.n} variant="still" src={villa.src} alt={villa.alt} flip={i % 2 === 1}>
              <SplitText as="p" className="scene-numeral" text={villa.n} />
              <h2 className="scene-heading">{villa.name}</h2>
              <p className="scene-body">{villa.line}</p>
            </Scene>
          ))}

          <Scene
            variant="still"
            src="/images/shallows-after-dark.jpg"
            alt="Faint bioluminescence breaking in shallow seawater on a moonless night."
            vtName="gate-gallery"
          >
            <a href="/gallery" className="scene-next">
              <span className="scene-eyebrow">Next chapter</span>
              <SplitText as="span" className="scene-title" text="Gallery" />
            </a>
          </Scene>
        </Rail>
      </main>

      <SiteChrome />
    </>
  );
}
