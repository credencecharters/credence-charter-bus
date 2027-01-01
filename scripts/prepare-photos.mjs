import { mkdirSync, readdirSync } from "node:fs"
import { dirname, resolve } from "node:path"
import { fileURLToPath } from "node:url"

import sharp from "sharp"

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..")
const sourceDir = resolve(root, "assets/photos")
const groups = ["fleet", "touring", "services", "scenery", "hero"]
const MAX_WIDTH = 1800
const HERO_WIDTH = 2400
const QUALITY = 82

const blog = (file) => `public/blogs/${file}.webp`
const original = (file) => `assets/background/${file}.jpg`

/**
 * `area` is [left, top, right, bottom] in percent. Vehicle photos are cut to
 * 3:2 here, so no card or gallery can crop the front or the wheels.
 * `extendLeft` adds that many pixels on the left. The closing banner needs the
 * room, because its photo runs in under the text.
 */
const edits = {
  "fleet/motor-coach-white": { area: [0, 3, 100, 91.9] },
  "fleet/motor-coach-wide": { area: [0, 15, 100, 91.2], extendLeft: 667 },
  "fleet/coach-bus-white": { area: [0, 4, 100, 92.9] },
  "fleet/coach-bus-cabin": { area: [0, 8, 100, 96.9], brightness: 1.25 },
  "fleet/limousine-lounge": { from: "assets/fleet-source/stretch-limo-interior.png" },
  "fleet/sprinter-van-cabin": { area: [4, 7, 100, 92.4] },
  "fleet/school-bus-cabin": { area: [0, 9, 100, 97.9] },
  "fleet/party-bus-white": { area: [0, 9, 100, 97.9] },
  "touring/entertainer-blue": { area: [0, 6, 100, 94.9] },
  "touring/trailer-enclosed": { area: [0, 8, 100, 96.9] },
  "services/staff-shuttle": { area: [0, 9, 100, 97.9] },
  "services/school-bus-row": { area: [27, 8, 100, 81] },
  "hero/bixby-bridge": { from: original("pexels-lesli-whitecotton-237271934-12422704"), area: [0, 8, 100, 100] },
  "scenery/coast-highway": { from: original("pexels-tom-briskey-99375926-12422182"), area: [0, 14, 100, 92] },
  "scenery/big-sur-bridge": { from: original("pexels-lesli-whitecotton-237271934-12422704"), area: [0, 14, 100, 94] },
  "scenery/mount-rushmore-flags": { from: blog("mount-rushmore-south-dakota"), area: [0, 4, 100, 96] },
  "scenery/mount-rushmore": { from: blog("mount-rushmore-south-dakota-2") },
  "scenery/chicago-cloud-gate": { from: blog("chicago-illinois"), area: [0, 2, 100, 98] },
  "scenery/chicago-ferris-wheel": { from: blog("chicago-illinois-2") },
  "scenery/philadelphia-skyline": { from: blog("philadelphia-pennsylvania"), area: [0, 10, 100, 88] },
  "scenery/gettysburg": { from: blog("gettysburg-pennsylvania-2") },
  "scenery/field-of-dreams": { from: blog("field-of-dreams-dyersville-iowa"), area: [0, 14, 100, 96] },
  "scenery/wedding-couple": { from: blog("how-to-rent-a-charter-bus-for-a-wedding") },
  "scenery/business-meeting": { from: blog("corporate-event-transportation-guide") },
  "scenery/friends-at-sunset": { from: blog("six-group-trips-worth-chartering-a-bus-for"), area: [0, 8, 100, 88] },
}

/** Mirrors the left edge and stretches it more and more, so nothing repeats. */
async function extendLeft(photo, extra) {
  const reach = 14
  const { data, info } = await photo
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true })
  const { height, channels } = info
  const width = info.width + extra
  const wide = Buffer.alloc(width * height * channels)
  for (let x = 0; x < width; x++) {
    const distance = extra - x
    const from =
      distance > 0 ? reach * (1 - Math.exp(-distance / reach)) : -distance
    const column = Math.floor(from)
    const next = Math.min(column + 1, info.width - 1)
    const blend = from - column
    for (let y = 0; y < height; y++) {
      for (let channel = 0; channel < channels; channel++) {
        const sample = (sourceX) =>
          data[(y * info.width + sourceX) * channels + channel]
        wide[(y * width + x) * channels + channel] = Math.round(
          sample(column) * (1 - blend) + sample(next) * blend
        )
      }
    }
  }
  return sharp(wide, { raw: { width, height, channels } })
}

async function writePhoto(name) {
  const {
    from,
    area = [0, 0, 100, 100],
    brightness = 1,
    extendLeft: extra,
  } = edits[name] ?? {}
  const source = from
    ? resolve(root, from)
    : resolve(sourceDir, `${name}.jpg`)
  const { width, height } = await sharp(source).metadata()
  const [left, top, right, bottom] = area
  const photo = sharp(source)
    .extract({
      left: Math.round((width * left) / 100),
      top: Math.round((height * top) / 100),
      width: Math.floor((width * (right - left)) / 100),
      height: Math.floor((height * (bottom - top)) / 100),
    })
    .modulate({ brightness })
  const info = await (extra ? await extendLeft(photo, extra) : photo)
    .resize(
      name.startsWith("hero/")
        ? { width: HERO_WIDTH }
        : { width: MAX_WIDTH, withoutEnlargement: true }
    )
    .webp({ quality: QUALITY })
    .toFile(resolve(root, `public/${name}.webp`))
  return `${name} ${info.width}x${info.height} ${Math.round(info.size / 1024)}KB`
}

const names = new Set(Object.keys(edits))
for (const group of groups) {
  mkdirSync(resolve(root, "public", group), { recursive: true })
  for (const file of readdirSync(resolve(sourceDir, group))) {
    names.add(`${group}/${file.replace(/\.jpg$/, "")}`)
  }
}
console.log((await Promise.all([...names].sort().map(writePhoto))).join("\n"))

await sharp(resolve(sourceDir, "hero/blue-ridge-coach.jpg"))
  .resize({ width: 1200, height: 630, position: "bottom" })
  .jpeg({ quality: 86 })
  .toFile(resolve(root, "public/hero/share.jpg"))
