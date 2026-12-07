/* Scene progress. Each [data-scene] gets two numbers, written as CSS
   variables, that the stylesheet turns into the cinematic transition:
     --p  0 -> 1 as the scene slides onto the screen (its frame grows)
     --q  0 -> 1 as it slides off (it darkens and lags behind)
   Measured from the scene's own rect, so it follows the rail's transform in
   rail mode and the page scroll in vertical mode. Rail calls update() in the
   same frame it moves the track; reduced motion never calls it, and the CSS
   defaults (--p 1, --q 0) show every scene whole and still. */

let scenes: HTMLElement[] = [];

export function collectScenes() {
  scenes = [...document.querySelectorAll<HTMLElement>("[data-scene]")];
}

export function updateScenes() {
  if (scenes.length === 0) return;
  const across = document.documentElement.dataset.rail === "on";
  const size = across ? document.documentElement.clientWidth : window.innerHeight;
  for (const el of scenes) {
    const r = el.getBoundingClientRect();
    const start = across ? r.left : r.top;
    const p = Math.min(1, Math.max(0, 1 - start / size));
    const q = Math.min(1, Math.max(0, -start / size));
    el.style.setProperty("--p", p.toFixed(4));
    el.style.setProperty("--q", q.toFixed(4));
  }
}
