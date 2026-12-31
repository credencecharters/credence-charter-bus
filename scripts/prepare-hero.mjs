import { mkdirSync, writeFileSync } from "node:fs"
import { dirname, resolve } from "node:path"
import { fileURLToPath } from "node:url"

import sharp from "sharp"

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..")
const sourceDir = resolve(root, "assets/hero")
const outDir = resolve(root, "public/hero")
const STAGE = { width: 2400, height: 1200 }
const SHADOW_PAD = 40

/** Where the front wheel meets the road, in the pixels of coach.png. */
const WHEEL = { x: 385, y: 467 }
/** From that wheel to the point where the two sides of the coach meet far away. */
const TO_HORIZON = { x: 639, y: -185 }

/**
 * `wheel` and `scale` place the coach on the road photo, `top` is the part of
 * the photo cut off above the 2:1 stage, and `gain` and `gamma` match the paint
 * to the light of the scene.
 */
const scenes = [
  {
    name: "canyon",
    label: "Canyons",
    alt: "White motor coach on a road below red rock cliffs",
    top: 130,
    wheel: { x: 640, y: 1158 },
    scale: 0.98,
    gain: [1.12, 1.09, 1.04],
    gamma: 0.95,
    shadow: 0.8,
  },
  {
    name: "mountain",
    label: "Mountains",
    alt: "White motor coach on a two-lane mountain road",
    top: 200,
    wheel: { x: 610, y: 1238 },
    scale: 0.84,
    gain: [0.84, 0.9, 0.97],
    gamma: 1.12,
    shadow: 0.85,
  },
  {
    name: "forest",
    label: "Forests",
    alt: "White motor coach on a highway between a pine forest and a rock wall",
    top: 150,
    wheel: { x: 700, y: 1218 },
    scale: 1,
    gain: [1.05, 1.05, 1.05],
    gamma: 1,
    shadow: 0.7,
  },
]

const contactShadow =
  "26,443 110,482 192,505 230,500 385,472 490,445 745,374 800,357 798,330 460,400 350,440 170,475"
const softShadow =
  "15,450 192,520 390,482 750,380 810,360 798,330 350,420"

function shadowLayer(width, height, strength) {
  return Buffer.from(
    `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <filter id="near" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation="7"/></filter>
      <filter id="far" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation="16"/></filter>
      <g transform="translate(${SHADOW_PAD} ${SHADOW_PAD})">
        <polygon points="${softShadow}" fill-opacity="${0.6 * strength}" filter="url(#far)"/>
        <polygon points="${contactShadow}" fill-opacity="${strength}" filter="url(#near)"/>
      </g>
    </svg>`
  )
}

async function writeCoach({ name, gain, gamma, shadow }) {
  const { data, info } = await sharp(resolve(sourceDir, "coach.png"))
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true })
  for (let index = 0; index < data.length; index += 4) {
    for (let channel = 0; channel < 3; channel += 1) {
      const value = (data[index + channel] / 255) ** gamma * gain[channel]
      data[index + channel] = Math.min(255, Math.round(value * 255))
    }
  }
  const coach = await sharp(data, { raw: info }).png().toBuffer()
  const width = info.width + 2 * SHADOW_PAD
  const height = info.height + 2 * SHADOW_PAD
  await sharp(shadowLayer(width, height, shadow))
    .composite([{ input: coach, left: SHADOW_PAD, top: SHADOW_PAD }])
    .webp({ quality: 88, alphaQuality: 90 })
    .toFile(resolve(outDir, `coach-${name}.webp`))
  return { width, height }
}

const percent = (value, total) => Number(((value / total) * 100).toFixed(3))

async function writeScene(scene) {
  const { name, label, alt, top, wheel, scale } = scene
  await sharp(resolve(sourceDir, `road-${name}.jpg`))
    .extract({ left: 0, top, ...STAGE })
    .webp({ quality: 80 })
    .toFile(resolve(outDir, `road-${name}.webp`))
  const sprite = await writeCoach(scene)
  const left = wheel.x - (WHEEL.x + SHADOW_PAD) * scale
  const above = wheel.y - top - (WHEEL.y + SHADOW_PAD) * scale
  const width = sprite.width * scale
  const height = sprite.height * scale
  const horizon = {
    x: wheel.x + TO_HORIZON.x * scale,
    y: wheel.y - top + TO_HORIZON.y * scale,
  }
  return {
    label,
    alt,
    road: `/hero/road-${name}.webp`,
    coach: `/hero/coach-${name}.webp`,
    coachBox: {
      left: percent(left, STAGE.width),
      top: percent(above, STAGE.height),
      width: percent(width, STAGE.width),
      height: percent(height, STAGE.height),
    },
    coachOrigin: {
      x: percent(horizon.x - left, width),
      y: percent(horizon.y - above, height),
    },
    roadOrigin: {
      x: percent(horizon.x, STAGE.width),
      y: percent(horizon.y, STAGE.height),
    },
  }
}

/** Stills for shared links and blog posts. */
async function writeStill({ road, coach, coachBox }) {
  const stage = await sharp(resolve(root, `public${road}`))
    .composite([
      {
        input: await sharp(resolve(root, `public${coach}`))
          .resize({ width: Math.round((coachBox.width * STAGE.width) / 100) })
          .toBuffer(),
        left: Math.round((coachBox.left * STAGE.width) / 100),
        top: Math.round((coachBox.top * STAGE.height) / 100),
      },
    ])
    .png()
    .toBuffer()
  await sharp(stage)
    .extract({ left: 0, top: 225, width: 1840, height: 966 })
    .resize(1200, 630)
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(resolve(root, `public${road.replace("road", "still").replace("webp", "jpg")}`))
}

mkdirSync(outDir, { recursive: true })
const written = await Promise.all(scenes.map(writeScene))
await Promise.all(written.map(writeStill))
writeFileSync(
  resolve(root, "src/data/hero-scenes.json"),
  `${JSON.stringify(written, null, 2)}\n`
)
console.log(written.map(({ road, coach }) => `${road} ${coach}`).join("\n"))
