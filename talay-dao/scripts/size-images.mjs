// Writes smaller copies of the photographs for srcset, and the width list the
// image loader reads. The originals in public/images are never touched: they
// stay the largest candidate, so no screen ever gets a second lossy pass.
//
// Run after adding or replacing a photograph: node scripts/size-images.mjs

import { readdir, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const PUBLIC = path.join(ROOT, "public");
const OUT_DIR = "images/sized";

// q90 with full-resolution colour: the plates are mostly haze and gradient,
// which is where lower settings band first.
const JPEG = { quality: 90, chromaSubsampling: "4:4:4", mozjpeg: true };

// Landscape plates run full-bleed; portrait plates sit in beats or crop to a
// bookend. Widths at or above the original are skipped.
const LADDER = { landscape: [1280, 1920, 2560, 3840], portrait: [720, 1080, 1440] };
// Ring thumbnails show at 70-110 CSS px; 240 covers a 2x screen.
const THUMB = 240;

// Folders whose photographs get a width ladder. Sized copies share one folder,
// so file names must stay unique across these.
const PLATE_DIRS = ["images", "images/villas"];

async function sizePlates(manifest) {
  for (const folder of PLATE_DIRS) await sizeFolder(manifest, folder);
}

async function sizeFolder(manifest, folder) {
  const dir = path.join(PUBLIC, folder);
  const files = (await readdir(dir)).filter((f) => f.endsWith(".jpg"));
  for (const file of files) {
    const src = path.join(dir, file);
    const { width, height } = await sharp(src).metadata();
    const ladder = (width > height ? LADDER.landscape : LADDER.portrait).filter((w) => w < width);
    const name = path.parse(file).name;
    for (const w of ladder) {
      await sharp(src).resize({ width: w }).jpeg(JPEG).toFile(path.join(PUBLIC, OUT_DIR, `${name}-${w}.jpg`));
    }
    manifest[`/${folder}/${file}`] = ladder;
    console.log(file, ladder.join(", "));
  }
}

async function sizeThumbs() {
  const dir = path.join(PUBLIC, "images/gallery");
  const out = path.join(dir, "thumb");
  await mkdir(out, { recursive: true });
  for (const file of (await readdir(dir)).filter((f) => f.endsWith(".jpg"))) {
    await sharp(path.join(dir, file)).resize({ width: THUMB }).jpeg(JPEG).toFile(path.join(out, file));
  }
  console.log("gallery thumbs", THUMB);
}

await mkdir(path.join(PUBLIC, OUT_DIR), { recursive: true });
const manifest = {};
await sizePlates(manifest);
await sizeThumbs();
await writeFile(
  path.join(ROOT, "src/content/image-widths.json"),
  JSON.stringify(manifest, null, 2) + "\n",
);
