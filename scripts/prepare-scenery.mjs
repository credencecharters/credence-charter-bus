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
 * `area` is [left, top, right, bottom] in percent. The crop keeps boats, garbled
 * signs and blurred borders out of the generated scenes.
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
  "wooded-highway": { from: blog("talladega-national-forest-alabama-2"), area: [0, 10, 100, 71.5], generated: true },
  "city-highway": { from: blog("jackson-mississippi-2"), area: [0, 14, 100, 75.5], generated: true },
  "river-road": { from: blog("livingston-montana"), area: [0, 12, 100, 73], generated: true },
  "desert-road": { from: blog("joshua-tree-national-park-california-2"), area: [0, 8, 100, 71], generated: true },
  "music-city-skyline": { from: blog("nashville-tennessee"), area: [0, 4, 100, 60], generated: true },
  "desert-city": { from: blog("las-vegas-nevada"), area: [0, 8, 100, 84], generated: true },
  "mountain-overlook": { from: blog("blue-ridge-parkway-north-carolina-and-virginia"), area: [0, 0, 100, 100], generated: true },
  "redwood-road": { from: blog("redwoods-state-park-california-2"), area: [0, 18, 100, 92], generated: true },
  "valley-farm": { from: blog("great-smoky-mountains-tennessee-2"), area: [0, 14, 100, 84], generated: true },
  "desert-garden": { from: blog("phoenix-arizona"), area: [0, 0, 100, 100], generated: true },
  "badlands-road": { from: blog("badlands-national-park-south-dakota"), area: [0, 0, 100, 100], generated: true },
  "red-rock-road": { from: blog("red-rock-canyon-nevada"), area: [0, 0, 100, 100], generated: true },
  "sandstone-arches": { from: blog("arches-national-park-utah"), area: [0, 0, 100, 100], generated: true },
  "valley-overlook": { from: blog("yosemite-national-park-california"), area: [0, 22, 100, 92], generated: true },
  "tree-lined-street": { from: blog("savannah-georgia-2"), area: [0, 20, 100, 100], generated: true },
  "valley-highway": { from: blog("gatlinburg-and-pigeon-forge-tennessee"), area: [0, 20, 100, 90], generated: true },
  "dusk-canyon-road": { from: blog("big-bend-national-park-texas-2"), area: [0, 20, 100, 90], generated: true },
  "mountain-road": { from: blog("skyline-drive-virginia-2"), area: [0, 8, 100, 60], generated: true },
  "fall-lake-road": { from: blog("mount-washington-new-hampshire"), area: [0, 22, 100, 92], generated: true },
  "hill-town": { from: blog("manchester-vermont-2"), area: [0, 8, 100, 74], generated: true },
  "mountain-city": { from: blog("denver-colorado-2"), area: [0, 6, 100, 66], generated: true },
  "prairie-road": { from: blog("theodore-roosevelt-national-park-medora-north-dakota-2"), area: [0, 20, 100, 90], generated: true },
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
