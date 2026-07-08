/**
 * Build tab icons from Playgoha Games wordmark (mascot crop only — readable at 16×16).
 * Run: node scripts/sync-cachgames-favicon.mjs
 */
import fs from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.join(__dirname, '..')
const LOGO = path.join(ROOT, 'public/images/logo/logo.png')
const OUT_DIR = path.join(ROOT, 'public')

async function main() {
  const meta = await sharp(LOGO).metadata()
  const w = meta.width || 240
  const h = meta.height || 88
  const cropSize = Math.min(h, Math.round(w * 0.38))

  const mascot = await sharp(LOGO)
    .extract({ left: 0, top: 0, width: cropSize, height: h })
    .resize(cropSize, cropSize, {
      fit: 'contain',
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png()
    .toBuffer()

  const sizes = [
    ['favicon.ico', 48],
    ['favicon.png', 32],
    ['apple-touch-icon.png', 180],
    ['images/logo/logo-icon.png', 512],
  ]

  for (const [rel, size] of sizes) {
    const out = path.join(OUT_DIR, rel)
    await fs.mkdir(path.dirname(out), { recursive: true })
    await sharp(mascot)
      .resize(size, size, {
        fit: 'contain',
        background: { r: 0, g: 0, b: 0, alpha: 0 },
      })
      .png()
      .toFile(out)
    console.log('Wrote', rel, `${size}x${size}`)
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
