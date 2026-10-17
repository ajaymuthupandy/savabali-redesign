// Shrinks public/images for deployment and rebuilds lib/image-dims.json.
// - Images no page references are moved to .media-originals/unused/
// - Every other image is backed up once to .media-originals/, then resized to
//   MAX_EDGE px on its long side and re-encoded (kept only if smaller)
// Safe to re-run: it always works from the backed-up original.
// Usage: node scripts/optimize-media.mjs
import { copyFile, mkdir, readdir, readFile, rename, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(".");
const IMAGES = path.join(ROOT, "public/images");
const BACKUP = path.join(ROOT, ".media-originals");
const MAX_EDGE = 2000;
const SOURCES = ["app", "components", "lib/content.ts"];

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else out.push(p);
  }
  return out;
}

const exists = (p) => stat(p).then(() => true, () => false);

// All source text, to tell which files are referenced
let source = "";
for (const s of SOURCES) {
  const full = path.join(ROOT, s);
  const files = (await stat(full)).isDirectory() ? await walk(full) : [full];
  for (const f of files) if (/\.(tsx?|css)$/.test(f)) source += await readFile(f, "utf8");
}

const dims = {};
let before = 0;
let after = 0;

for (const file of await walk(IMAGES)) {
  const rel = path.relative(IMAGES, file).split(path.sep).join("/");
  if (!/\.(jpe?g|png)$/i.test(rel)) continue;

  if (!source.includes(path.basename(rel))) {
    const dest = path.join(BACKUP, "unused", rel);
    await mkdir(path.dirname(dest), { recursive: true });
    await rename(file, dest);
    console.log("unused  ", rel);
    continue;
  }

  const original = path.join(BACKUP, "images", rel);
  if (!(await exists(original))) {
    await mkdir(path.dirname(original), { recursive: true });
    await copyFile(file, original);
  }

  const input = await readFile(original);
  const isPng = /\.png$/i.test(rel);
  const pipeline = sharp(input).rotate().resize({ width: MAX_EDGE, height: MAX_EDGE, fit: "inside", withoutEnlargement: true });
  const output = isPng
    ? await pipeline.png({ compressionLevel: 9, palette: true, quality: 90 }).toBuffer()
    : await pipeline.jpeg({ quality: 78, mozjpeg: true, progressive: true }).toBuffer();

  const best = output.length < input.length ? output : input;
  await writeFile(file, best);
  const meta = await sharp(best).metadata();
  // EXIF-rotated originals report pre-rotation size; the re-encoded file is already upright
  const swap = best === input && (meta.orientation ?? 1) >= 5;
  dims[`/images/${rel}`] = swap ? [meta.height, meta.width] : [meta.width, meta.height];
  before += input.length;
  after += best.length;
}

const sorted = Object.fromEntries(Object.entries(dims).sort(([a], [b]) => a.localeCompare(b)));
await writeFile(path.join(ROOT, "lib/image-dims.json"), JSON.stringify(sorted, null, 2) + "\n");

const mb = (n) => (n / 1024 / 1024).toFixed(1) + " MB";
console.log(`\n${Object.keys(dims).length} images: ${mb(before)} → ${mb(after)}`);
