/**
 * Extract logo with transparent background (nav bar shows through — no plate / glow box).
 * Also writes an opaque OG variant flattened to NAV_BAR_BG.
 */
import fs from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'
import sharp from 'sharp'
import { NAV_BAR_BG, parseHex, isLogoPixel } from './logo-bg.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.join(__dirname, '..')
const SOURCE =
  process.env.LOGO_SOURCE ||
  '/Users/zw/.cursor/projects/Users-zw-2/assets/7a097795a20f89c04b5cfbef7c621e3e-cf4d090a-a6b0-4b4c-a2e0-587a3fe4cf01.png'
const LOGO = path.join(ROOT, 'public/images/logo/logo.png')
const LOGO_FULL = path.join(ROOT, 'public/images/logo/logo-full.png')
const LOGO_OG = path.join(ROOT, 'public/images/logo/logo-og.png')

const nav = parseHex(NAV_BAR_BG)

async function loadSource() {
  for (const p of [SOURCE, LOGO_FULL, LOGO]) {
    try {
      await fs.access(p)
      return p
    } catch {
      /* try next */
    }
  }
  throw new Error('No logo source image found')
}

async function extractTransparent(inputPath, outputPath) {
  const { data, info } = await sharp(inputPath).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  const { width, height, channels } = info
  const out = Buffer.alloc(width * height * 4)

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const si = (y * width + x) * channels
      const oi = (y * width + x) * 4
      const r = data[si]
      const g = data[si + 1]
      const b = data[si + 2]

      if (isLogoPixel(r, g, b)) {
        out[oi] = r
        out[oi + 1] = g
        out[oi + 2] = b
        out[oi + 3] = 255
      } else {
        out[oi + 3] = 0
      }
    }
  }

  await sharp(out, { raw: { width, height, channels: 4 } })
    .png()
    .trim({ threshold: 1 })
    .toFile(outputPath)

  const meta = await sharp(outputPath).metadata()
  console.log('Transparent logo →', path.basename(outputPath), `${meta.width}×${meta.height}`)
  return outputPath
}

async function writeOgFlattened(transparentPath) {
  await sharp(transparentPath)
    .flatten({ background: nav })
    .png()
    .toFile(LOGO_OG)
  console.log('OG flatten →', path.basename(LOGO_OG))
}

async function main() {
  const input = await loadSource()
  await extractTransparent(input, LOGO)
  await fs.copyFile(LOGO, LOGO_FULL)
  await writeOgFlattened(LOGO)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
