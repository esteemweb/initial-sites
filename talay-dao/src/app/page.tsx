import { Scene } from "@/components/Scene";
import { SplitText } from "@/components/SplitText";
import { Rail } from "@/components/Rail";
import { SiteChrome } from "@/components/SiteChrome";

/* Talay Dao — the homepage is the essay.

   TAKEN wholesale from refs/tandjung-sari §9: the reference's homepage IS
   its "Our Story" narrative — eleven panels, no feature grid, no
   testimonials, no pricing, no footer, and zero inline CTAs. For a
   twelve-villa property that is the most appropriate decision in the
   whole autopsy.

   Copy SHAPE is taken (headings as 8-20 word statements, paragraphs of
   25-83 words, third person, past tense, no second person, no
   imperatives). Every word here is written for this project.

   Cinematic rhythm: every chapter is one screen. Photographs that can fill
   the screen do (bleed); portraits sit full height beside their words
   (still); the times of day are intertitles (card). */

/* Hoisted out of the component body: static content, rebuilt on every
   render otherwise. Audit finding (rendering-hoist-jsx). */
const TIDE_BEATS = [
  {
    time: "07:40",
    shot: "Low water · sand flats",
    src: "/images/tide-low-water-flats.jpg",
    alt: "Ribbed tidal sand flats at low water, running out toward distant limestone stacks.",
    body: "At low water the bay walks out for two hundred metres and the boats sit down on their keels. The flats fill with people collecting shellfish, and they are gone again by nine.",
  },
  {
    time: "13:20",
    shot: "High water · jetty",
    src: "/images/tide-high-water-jetty.jpg",
    alt: "A weathered timber jetty running out into calm water at high tide.",
    body: "By the middle of the day the water has come back to the foot of the steps. This is the only window in which the jetty is usable, which is why lunch is late here and nobody explains why.",
  },
  {
    time: "18:05",
    shot: "Turning tide · west light",
    src: "/images/tide-turning-west-light.jpg",
    alt: "Distant limestone islands appearing to float above flat water in hazy west light.",
    body: "The turn comes with the light behind the karsts. For about twenty minutes the bay goes completely flat, and the far islands appear to be sitting slightly above the water rather than in it.",
  },
] as const;

export default function Home() {
  return (
    <>
      <main id="main">
        <Rail>
          <Scene
            variant="bleed"
            src="/images/hero-bay-first-light.jpg"
            alt="Limestone stacks in Phang Nga Bay at first light, seen low across flat water."
            vtName="gate-story"
            priority
          >
            <p className="scene-eyebrow">Koh Yao Noi · Phang Nga Bay</p>
            <SplitText as="h1" className="scene-title" text="Talay Dao" />
          </Scene>

          <Scene variant="card" inset={{ src: "/images/gallery/longtail-hull.jpg", alt: "A painted longtail boat drawn up on wet sand, limestone stacks behind." }}>
            <SplitText as="p" className="scene-numeral" text="06:14" />
            <p className="scene-body">
              The longtail from Bang Rong takes forty minutes, and for most of
              them there is nothing to look at but water. Then the limestone
              comes up out of the bay, one stack, then a dozen, and Koh Yao
              Noi arranges itself behind them, low and green and almost
              entirely unlit.
            </p>
          </Scene>

          <Scene
            variant="still"
            src="/images/villa-terrace-morning.jpg"
            alt="An empty timber villa terrace in the morning, framed by a weathered teak post."
          >
            <p className="scene-eyebrow">The plan</p>
            <SplitText as="h2" className="scene-heading" text="Twelve villas were set along a single tideline, and nothing was built behind them." />
            <p className="scene-body">
              The land rises steeply a hundred metres inland, which settled the
              plan before anyone drew it. Every villa faces the same water at
              the same angle, and none of them can see another. The count was
              fixed at twelve because thirteen would have required clearing
              the ridge.
            </p>
          </Scene>

          <Scene
            variant="bleed"
            src="/images/ridge-line-afternoon.jpg"
            alt="A steep jungle ridge rising behind a narrow shoreline in afternoon shade."
          >
            <SplitText as="h2" className="scene-heading" text="The island has no streetlights, and the owners declined to add any." />
            <p className="scene-body">
              Power arrives on a single line from the mainland and goes down
              often enough that the lamps in each villa were chosen for how
              they look unlit. The generator runs the kitchen and nothing else.
            </p>
          </Scene>

          <Scene variant="card" inset={{ src: "/images/gallery/planting-path.jpg", alt: "A sandy path running down to the water between dense planting." }}>
            <p className="scene-eyebrow">A day, in three parts</p>
            <SplitText as="h2" className="scene-heading" text="The tide moves four metres here, so the shoreline is a different shape twice a day." />
          </Scene>

          {TIDE_BEATS.map((beat, i) => (
            <Scene key={beat.time} variant="still" src={beat.src} alt={beat.alt} flip={i % 2 === 1}>
              <SplitText as="p" className="scene-numeral" text={beat.time} />
              <p className="scene-eyebrow">{beat.shot}</p>
              <p className="scene-body">{beat.body}</p>
            </Scene>
          ))}

          <Scene variant="card" inset={{ src: "/images/gallery/hanging-lantern.jpg", alt: "A brass lantern hanging from the eaves against the evening sky." }}>
            <SplitText as="p" className="scene-numeral" text="19:52" />
            <p className="scene-body">
              Sunset is not an event on this coast so much as a change of
              material. The water stops reflecting and starts absorbing, and
              the karsts lose their depth and become flat cut-outs against
              what is left of the light.
            </p>
          </Scene>

          <Scene
            variant="still"
            flip
            src="/images/shallows-after-dark.jpg"
            alt="Faint bioluminescence breaking in shallow seawater on a moonless night."
          >
            <p className="scene-eyebrow">Below</p>
            <SplitText as="h2" className="scene-heading" text="After dark the water does the lighting, and it does it unreliably." />
            <p className="scene-body">
              For a few weeks around the new moon the plankton in the shallows
              carry a cold blue light that breaks wherever the surface is
              disturbed: a foot, an oar, a fish turning. It is what the house
              is named for. It does not happen on request, and the staff have
              learned not to promise it.
            </p>
          </Scene>

          <Scene
            variant="bleed"
            src="/images/villa-interior-lamplight.jpg"
            alt="A timber villa interior at night, lit by a single low lamp."
            vtName="gate-villas"
          >
            <a href="/villas" className="scene-next">
              <span className="scene-eyebrow">Next chapter</span>
              <SplitText as="span" className="scene-title" text="The Villas" />
            </a>
          </Scene>
        </Rail>
      </main>

      <SiteChrome />
    </>
  );
}
