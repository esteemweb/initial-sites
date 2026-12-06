import { atmosphere } from "@/lib/content";
import { Pace } from "./pace-text";

/* One screen that does nothing but speak: the room where someone has decided
   not to talk. No label, no log line. Under it, the recording of that room:
   four seconds of a line that is never quite flat (the radiator, a car, your
   own breathing), ending at the red mark where most people speak. It repeats
   the passage, so assistive tech skips it. */

const SECONDS = 4;
const W = 400; // 100 units a second
const H = 40;

type Mark = { s: number; label: string; row: 1 | 2; amp: number; width: number; freq: number; end?: boolean };
const MARKS: Mark[] = [
  // a radiator ticks: short, sharp
  { s: 0.7, label: "Radiator", row: 1, amp: 5, width: 0.05, freq: 0.5 },
  // a car: a low swell that comes and goes
  { s: 1.75, label: "A car, two streets away", row: 2, amp: 7, width: 0.24, freq: 1.4 },
  // breathing, held level: two slow humps
  { s: 2.9, label: "Your breathing", row: 1, amp: 8, width: 0.28, freq: 3.2, end: true },
];

/* the trace: a near-flat line plus a few bumps, deterministic, drawn once on
   the server */
function trace() {
  const pts: string[] = [];
  for (let x = 0; x <= W; x += 2) {
    const s = x / 100;
    let y = Math.sin(x * 1.7) * 0.35; // room tone
    for (const m of MARKS) {
      const g = Math.exp(-((s - m.s) ** 2) / (2 * m.width ** 2));
      y += g * m.amp * Math.sin((x / (m.freq * 10)) * Math.PI);
    }
    pts.push(`${x === 0 ? "M" : "L"}${x} ${(H / 2 - y).toFixed(2)}`);
  }
  return pts.join(" ");
}
const D = trace();

export function Atmosphere() {
  return (
    <section className="section on-night atmosphere" data-at="0" aria-label="A room where someone has decided not to talk">
      <p className="pace say-xl">
        <Pace text={atmosphere} />
      </p>
      <div className="silence-strip" aria-hidden="true">
        {MARKS.map((m) => (
          <span
            key={m.label}
            className={`ss-mark label quiet ss-row-${m.row}${m.end ? " ss-end" : ""}`}
            style={{ left: `${(m.s / SECONDS) * 100}%` }}
          >
            {/* phones keep the first clause: the rest would run off the strip */}
            {m.label.split(",")[0]}
            {m.label.includes(",") && <span className="max-md:hidden">,{m.label.split(",").slice(1).join(",")}</span>}
          </span>
        ))}
        <svg className="ss-trace" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" focusable="false">
          <path d={D} />
        </svg>
        <span className="ss-cut" />
        {Array.from({ length: SECONDS + 1 }, (_, i) => (
          <span key={i} className={`ss-time label quiet${i === 0 ? " ss-t0" : i === SECONDS ? " ss-tend" : ""}`} style={{ left: `${(i / SECONDS) * 100}%` }}>
            {i === SECONDS ? "4 sec" : `${i}`}
          </span>
        ))}
      </div>
    </section>
  );
}
