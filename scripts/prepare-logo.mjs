import { writeFileSync } from "node:fs"
import { dirname, resolve } from "node:path"
import { fileURLToPath } from "node:url"

import sharp from "sharp"

const here = dirname(fileURLToPath(import.meta.url))
const root = resolve(here, "..")
const markFile = resolve(root, "public/brand/credence-wheel-mark.svg")
const stackedLogoFile = resolve(root, "public/brand/credence-wheel-logo-stacked.svg")
const iconFile = resolve(root, "src/app/icon.png")
const faviconFile = resolve(root, "src/app/favicon.ico")
const appleIconFile = resolve(root, "src/app/apple-icon.png")
const logoSquareFile = resolve(root, "public/brand/logo-square.png")

/** Google only accepts a search-results favicon whose edge is a multiple of 48px. */
const ICON_SIZE = 480
const FAVICON_SIZES = [16, 32, 48]
const APPLE_ICON_SIZE = 180
const LOGO_SQUARE_SIZE = 512
const LOGO_SQUARE_PADDING = 40
const RENDER_DENSITY = 600

function markIcon(size) {
  return sharp(markFile, { density: RENDER_DENSITY })
    .resize(size, size)
    .png({ compressionLevel: 9 })
    .toBuffer()
}

function squareLogo() {
  const inner = LOGO_SQUARE_SIZE - LOGO_SQUARE_PADDING * 2
  return sharp(stackedLogoFile, { density: RENDER_DENSITY })
    .resize(inner, inner, { fit: "contain", background: "#ffffff" })
    .extend({
      top: LOGO_SQUARE_PADDING,
      bottom: LOGO_SQUARE_PADDING,
      left: LOGO_SQUARE_PADDING,
      right: LOGO_SQUARE_PADDING,
      background: "#ffffff",
    })
    .flatten({ background: "#ffffff" })
    .png({ compressionLevel: 9 })
    .toBuffer()
}

/** Hand-built ICO container: sharp has no .ico encoder, and PNG-in-ICO is universally read. */
function icoFile(images) {
  const header = Buffer.alloc(6)
  header.writeUInt16LE(1, 2)
  header.writeUInt16LE(images.length, 4)
  const directory = Buffer.alloc(16 * images.length)
  let offset = header.length + directory.length
  images.forEach(({ size, data }, index) => {
    const entry = index * 16
    directory.writeUInt8(size, entry)
    directory.writeUInt8(size, entry + 1)
    directory.writeUInt16LE(1, entry + 4)
    directory.writeUInt16LE(32, entry + 6)
    directory.writeUInt32LE(data.length, entry + 8)
    directory.writeUInt32LE(offset, entry + 12)
    offset += data.length
  })
  return Buffer.concat([header, directory, ...images.map((image) => image.data)])
}

writeFileSync(iconFile, await markIcon(ICON_SIZE))
writeFileSync(appleIconFile, await markIcon(APPLE_ICON_SIZE))
writeFileSync(
  faviconFile,
  icoFile(
    await Promise.all(
      FAVICON_SIZES.map(async (size) => ({ size, data: await markIcon(size) }))
    )
  )
)
/**
 * Next's icon/apple-icon file convention serves at a content-hashed route
 * (/icon?<hash>), not a stable URL, so it can't be referenced from JSON-LD.
 * This static copy in public/ is what src/lib/jsonld.tsx's `logo` field uses.
 */
writeFileSync(logoSquareFile, await squareLogo())

console.log(`icon    ${ICON_SIZE}px  src/app/icon.png`)
console.log(`favicon ${FAVICON_SIZES.join("/")}px  src/app/favicon.ico`)
console.log(`apple   ${APPLE_ICON_SIZE}px  src/app/apple-icon.png`)
console.log(`square  ${LOGO_SQUARE_SIZE}px  public/brand/logo-square.png`)
