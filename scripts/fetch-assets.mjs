// One-off: download every image used on savabali.com into public/images/<page>/
import { mkdir, writeFile, access } from "node:fs/promises";
import path from "node:path";

const BASE = "https://www.savabali.com";
const PAGES = {
  home: "/",
  food: "/food.html",
  reservation: "/reservation.html",
  retreats: "/retreats.html",
  tours: "/sightseeing-tours.html",
  packages: "/special-packages.html",
  venue: "/venue-booking.html",
};
const OUT = path.resolve("public/images");
const UA = { "User-Agent": "Mozilla/5.0" };

const exists = (p) => access(p).then(() => true, () => false);

for (const [name, url] of Object.entries(PAGES)) {
  const html = await (await fetch(BASE + url, { headers: UA })).text();
  const found = new Set(html.match(/\/uploads\/[^"'&)\s?]+\.(?:jpe?g|png)/gi) ?? []);
  // Prefer the full-size "_orig" variant when both exist
  const byName = new Map();
  for (const src of found) {
    const clean = path.basename(src).replace(/_orig(?=\.)/, "").toLowerCase();
    if (!byName.has(clean) || src.includes("_orig")) byName.set(clean, src);
  }
  const dir = path.join(OUT, name);
  await mkdir(dir, { recursive: true });
  for (const [file, src] of byName) {
    const dest = path.join(dir, file);
    if (await exists(dest)) continue;
    const res = await fetch(BASE + src, { headers: UA });
    if (!res.ok) { console.warn("skip", src, res.status); continue; }
    await writeFile(dest, Buffer.from(await res.arrayBuffer()));
    console.log(name, file);
  }
}
