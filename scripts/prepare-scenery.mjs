import { mkdirSync } from "node:fs"
import { dirname, resolve } from "node:path"
import { fileURLToPath } from "node:url"

import sharp from "sharp"

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..")
const outDir = resolve(root, "public/scenery")
const MAX_WIDTH = 1800
const QUALITY = 82
/** The generated blog scenes are very warm, which fights the navy band beside them. */
const GENERATED_SATURATION = 0.88

const blog = (file) => `public/blogs/${file}.webp`
const original = (file) => `assets/background/${file}.jpg`

/**
 * `area` is [left, top, right, bottom] in percent. The blog scenes have buses
 * near the bottom or the sides, so the crop is what keeps them out of the page
 * tops at every screen size.
 */
const photos = {
  "coast-highway": { from: original("pexels-tom-briskey-99375926-12422182"), area: [0, 14, 100, 92] },
  "big-sur-bridge": { from: original("pexels-lesli-whitecotton-237271934-12422704"), area: [0, 14, 100, 94] },
  "mount-rushmore-flags": { from: blog("mount-rushmore-south-dakota"), area: [0, 4, 100, 96] },
  "mount-rushmore": { from: blog("mount-rushmore-south-dakota-2"), area: [0, 0, 100, 100] },
  "chicago-cloud-gate": { from: blog("chicago-illinois"), area: [0, 2, 100, 98] },
  "chicago-ferris-wheel": { from: blog("chicago-illinois-2"), area: [0, 0, 100, 100] },
  "philadelphia-skyline": { from: blog("philadelphia-pennsylvania"), area: [0, 10, 100, 88] },
  gettysburg: { from: blog("gettysburg-pennsylvania-2"), area: [0, 0, 100, 100] },
  "field-of-dreams": { from: blog("field-of-dreams-dyersville-iowa"), area: [0, 14, 100, 96] },
  "wedding-couple": { from: blog("how-to-rent-a-charter-bus-for-a-wedding"), area: [0, 0, 100, 100] },
  "business-meeting": { from: blog("corporate-event-transportation-guide"), area: [0, 0, 100, 100] },
  "friends-at-sunset": { from: blog("six-group-trips-worth-chartering-a-bus-for"), area: [0, 8, 100, 88] },
  "concert-stage": { from: "public/touring/concert-sound-crew.webp", area: [0, 22, 97, 86] },
  "river-gorge": { from: blog("columbia-river-gorge-hood-river-oregon"), area: [0, 8, 100, 71], generated: true },
  "red-rock-canyon": { from: blog("zion-national-park-utah"), area: [0, 19.5, 100, 72], generated: true },
  "rocky-harbor": { from: blog("bar-harbor-maine"), area: [0, 12, 100, 73], generated: true },
  "riverboat-skyline": { from: blog("new-orleans-louisiana-2"), area: [0, 16, 100, 78.5], generated: true },
  "golden-gate": { from: blog("san-francisco-california-2"), area: [0, 7, 100, 68.5], generated: true },
  "mountain-lake": { from: blog("lake-tahoe-nevada"), area: [0, 23, 87, 77.5], generated: true },
  "tropical-beach": { from: blog("kauai-hawaii"), area: [0, 23, 100, 88], generated: true },
  "wooded-highway": { from: blog("talladega-national-forest-alabama-2"), area: [0, 10, 100, 71.5], generated: true },
  "island-harbor": { from: blog("san-juan-islands-washington-2"), area: [0, 12, 100, 74], generated: true },
  "lakeshore-cliffs": { from: blog("pictured-rocks-national-lakeshore-munising-michigan"), area: [0, 41, 100, 95.5], generated: true },
  "city-highway": { from: blog("jackson-mississippi-2"), area: [0, 14, 100, 75.5], generated: true },
  "granite-valley": { from: blog("yosemite-national-park-california"), area: [0, 7, 100, 71], generated: true },
  "alpine-town": { from: blog("aspen-colorado"), area: [0, 8, 100, 74], generated: true },
  "river-road": { from: blog("livingston-montana"), area: [0, 12, 100, 73], generated: true },
  "desert-road": { from: blog("joshua-tree-national-park-california-2"), area: [0, 8, 100, 71], generated: true },
  "music-city": { from: blog("nashville-tennessee"), area: [0, 4, 100, 70], generated: true },
  "desert-city": { from: blog("las-vegas-nevada"), area: [0, 8, 100, 84], generated: true },
  "crater-lake": { from: blog("crater-lake-national-park-oregon"), area: [0, 19.5, 100, 69.5], generated: true },
  "river-city": { from: blog("baton-rouge-louisiana"), area: [0, 14, 100, 80], generated: true },
  lighthouse: { from: blog("hunting-island-state-park-st-helena-island-south-carolina-2"), area: [0, 8, 100, 80], generated: true },
  "wooded-ridges": { from: blog("cheaha-state-park-alabama"), area: [0, 4, 100, 54], generated: true },
}

async function writePhoto([name, { from, area, generated }]) {
  const source = sharp(resolve(root, from)).rotate()
  const { width, height } = await sharp(resolve(root, from)).metadata()
  const [left, top, right, bottom] = area
  const crop = source.extract({
    left: Math.round((width * left) / 100),
    top: Math.round((height * top) / 100),
    width: Math.floor((width * (right - left)) / 100),
    height: Math.floor((height * (bottom - top)) / 100),
  })
  if (generated) crop.modulate({ saturation: GENERATED_SATURATION })
  const info = await crop
    .resize({ width: MAX_WIDTH, withoutEnlargement: true })
    .webp({ quality: QUALITY })
    .toFile(resolve(outDir, `${name}.webp`))
  return `${name} ${info.width}x${info.height} ${Math.round(info.size / 1024)}KB`
}

mkdirSync(outDir, { recursive: true })
console.log((await Promise.all(Object.entries(photos).map(writePhoto))).join("\n"))
