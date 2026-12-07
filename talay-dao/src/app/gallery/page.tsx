import type { Metadata } from "next";
import { Panel, Cluster } from "@/components/Panel";
import { SplitText } from "@/components/SplitText";
import { Scene } from "@/components/Scene";
import { Rail } from "@/components/Rail";
import { SiteChrome } from "@/components/SiteChrome";
import { RadialCarousel } from "@/components/RadialCarousel";
import { GALLERY } from "@/content/gallery";

/* Gallery — the third chapter.

   `/gallery` is one of the routes the reference's nav names and that this
   build had never made. The radial carousel gets a real home rather than
   being parked in a demo page. */

export const metadata: Metadata = {
  title: "Gallery — Talay Dao",
  description:
    "Rooms, water, weather and light at a twelve-villa sanctuary on Koh Yao Noi.",
};

export default function Gallery() {
  return (
    <>
      <main id="main">
        <Rail>
          <Scene
            variant="bleed"
            src="/images/ridge-line-afternoon.jpg"
            alt="A steep jungle ridge rising behind a narrow shoreline in afternoon shade."
            vtName="gate-gallery"
            priority
          >
            <p className="scene-eyebrow">Chapter three</p>
            <SplitText as="h1" className="scene-title" text="Gallery" />
          </Scene>

          <Scene variant="card" inset={{ src: "/images/gallery/daybed-linen.jpg", alt: "An unmade daybed with creased linen and an open book, under a shuttered window." }}>
            <SplitText as="p" className="scene-numeral" text="Ten" />
            <p className="scene-body">
              Nothing here was styled for a camera. The rooms are photographed
              as they are left, which is why the linen is creased and the brass
              has gone green, and why the same doorway looks like two different
              places depending on the hour.
            </p>
          </Scene>

          {/* The ring stays a working panel rather than a scene: it is
              dragged, and a moving frame would fight the drag. */}
          <Panel height="tall" className="panel-carousel panel-night">
            <Cluster eyebrow="Drag to turn" className="mb-xl">
              <h2 className="scene-heading">
                Ten frames, arranged in a ring. Drag it round and open any one
                of them.
              </h2>
            </Cluster>
            <RadialCarousel items={GALLERY} initialExpanded />
          </Panel>

          <Scene
            variant="bleed"
            src="/images/hero-bay-first-light.jpg"
            alt="Limestone stacks in Phang Nga Bay at first light, seen low across flat water."
            vtName="gate-story"
          >
            <a href="/" className="scene-next">
              <span className="scene-eyebrow">Back to the start</span>
              <SplitText as="span" className="scene-title" text="Our Story" />
            </a>
          </Scene>
        </Rail>
      </main>

      <SiteChrome />
    </>
  );
}
