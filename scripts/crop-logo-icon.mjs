/**
 * Extract pixel gamepad from full llgame banner (drops text + horizontal canvas).
 * Output: public/images/logo/logo-icon.png (square gamepad, transparent)
 */
import path from 'path'
import { fileURLToPath } from 'url'
import sharp from 'sharp'
import { isLogoPixel, isWordmark } from './logo-bg.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.join(__dirname, '..')
const SOURCE =
  process.env.LOGO_SOURCE ||
  '/Users/zw/.cursor/projects/Users-zw-2/assets/7a097795a20f89c04b5cfbef7c621e3e-cf4d090a-a6b0-4b4c-a2e0-587a3fe4cf01.png'
const FALLBACK = path.join(ROOT, 'public/images/logo/logo-full.png')
const OUT = path.join(ROOT, 'public/images/logo/logo-icon.png')
const FAVICON = path.join(ROOT, 'public/favicon.png')
const APPLE = path.join(ROOT, 'public/apple-touch-icon.png')

function isBackground(r, g, b) {
  return !isLogoPixel(r, g, b)
}

function isWhiteText(r, g, b, a) {
  if (a < 16) return false
  return isWordmark(r, g, b)
}

function isGamepadPixel(r, g, b, a, x, y, box) {
  if (a < 10) return false
  if (isBackground(r, g, b)) return false
  if (isWhiteText(r, g, b, a)) return false

  const bw = box.x1 - box.x0 || 1
  const bh = box.y1 - box.y0 || 1
  const rx = (x - box.x0) / bw
  const ry = (y - box.y0) / bh
  const min = Math.min(r, g, b)
  const max = Math.max(r, g, b)
  const sat = max - min

  // Wordmark sits on the middle bar of the pad — drop non-cyan pixels there
  if (ry > 0.36 && ry < 0.64 && rx > 0.12 && rx < 0.94) {
    if (min > 95 || sat < 38) return false
    if (!(b > 85 && g > 60 && b >= r + 8)) return false
  }

  // Cyan / blue gradient strokes and fills
  if (b > 70 && g > 55 && b >= r) return true
  if (g > 120 && b > 120) return true
  return false
}

async function resolveSource() {
  const fs = await import('fs/promises')
  try {
    await fs.access(SOURCE)
    return SOURCE
  } catch {
    try {
      await fs.access(FALLBACK)
      return FALLBACK
    } catch {
      return path.join(ROOT, 'public/images/logo/logo-full.png')
    }
  }
}

async function main() {
  const fs = await import('fs/promises')
  const source = await resolveSource()

  const bannerPath = path.join(ROOT, 'public/images/logo/logo.png')
  const fullPath = path.join(ROOT, 'public/images/logo/logo-full.png')
  if (source !== bannerPath && source !== OUT) {
    await fs.mkdir(path.dirname(fullPath), { recursive: true })
    await fs.copyFile(source, fullPath).catch(() => {})
    await fs.copyFile(source, bannerPath).catch(() => {})
  }

  const { data, info } = await sharp(source).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  const { width, height, channels } = info

  let x0 = width
  let y0 = height
  let x1 = 0
  let y1 = 0

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * channels
      const r = data[i]
      const g = data[i + 1]
      const b = data[i + 2]
      const a = data[i + 3]
      if (!isGamepadPixel(r, g, b, a, x, y, { x0, y0, x1, y1 })) continue
      if (x < x0) x0 = x
      if (y < y0) y0 = y
      if (x > x1) x1 = x
      if (y > y1) y1 = y
    }
  }

  if (x1 <= x0) throw new Error('Could not detect gamepad pixels in logo source')

  const pad = Math.round(Math.max(x1 - x0, y1 - y0) * 0.1)
  const cx = Math.round((x0 + x1) / 2)
  const cy = Math.round((y0 + y1) / 2)
  const half = Math.round(Math.max(x1 - x0, y1 - y0) / 2) + pad
  const left = Math.max(0, cx - half)
  const top = Math.max(0, cy - half)
  const size = Math.min(half * 2, width - left, height - top)

  const outData = Buffer.alloc(size * size * 4)
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const sx = left + x
      const sy = top + y
      const oi = (y * size + x) * 4
      if (sx >= width || sy >= height) {
        outData[oi + 3] = 0
        continue
      }
      const si = (sy * width + sx) * channels
      const r = data[si]
      const g = data[si + 1]
      const b = data[si + 2]
      const a = data[si + 3]
      const nx = x / size
      const ny = y / size
      const inWordmarkBand = ny > 0.34 && ny < 0.62 && nx > 0.1 && nx < 0.92
      const strongCyan = b > 115 && g > 75 && r < 95 && Math.max(r, g, b) - Math.min(r, g, b) > 45

      if (
        isGamepadPixel(r, g, b, a, sx, sy, { x0, y0, x1, y1 }) &&
        !(inWordmarkBand && !strongCyan)
      ) {
        outData[oi] = r
        outData[oi + 1] = g
        outData[oi + 2] = b
        outData[oi + 3] = 255
      } else {
        outData[oi + 3] = 0
      }
    }
  }

  // Fill wordmark knockouts (hollow text) inside the pad body
  for (let pass = 0; pass < 4; pass++) {
    const next = Buffer.from(outData)
    for (let y = 1; y < size - 1; y++) {
      for (let x = 1; x < size - 1; x++) {
        const nx = x / size
        const ny = y / size
        if (!(ny > 0.32 && ny < 0.64 && nx > 0.08 && nx < 0.94)) continue
        const oi = (y * size + x) * 4
        if (outData[oi + 3] > 0) continue

        let count = 0
        let sr = 0
        let sg = 0
        let sb = 0
        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            if (!dx && !dy) continue
            const ni = ((y + dy) * size + (x + dx)) * 4
            if (outData[ni + 3] === 0) continue
            count++
            sr += outData[ni]
            sg += outData[ni + 1]
            sb += outData[ni + 2]
          }
        }
        if (count >= 4) {
          next[oi] = Math.round(sr / count)
          next[oi + 1] = Math.round(sg / count)
          next[oi + 2] = Math.round(sb / count)
          next[oi + 3] = 255
        }
      }
    }
    next.copy(outData)
  }

  const icon = sharp(outData, { raw: { width: size, height: size, channels: 4 } }).png()
  await fs.mkdir(path.dirname(OUT), { recursive: true })
  await icon.clone().resize(512, 512, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).toFile(OUT)
  await icon.clone().resize(32, 32, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).toFile(FAVICON)
  await icon.clone().resize(180, 180, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).toFile(APPLE)

  const meta = await sharp(OUT).metadata()
  console.log('Wrote gamepad icon:', OUT, `${meta.width}x${meta.height}`)

  const { spawn } = await import('node:child_process')
  await new Promise((resolve, reject) => {
    const child = spawn(process.execPath, ['scripts/harmonize-logo-bg.mjs'], {
      cwd: ROOT,
      stdio: 'inherit',
    })
    child.on('exit', (code) => (code === 0 ? resolve() : reject(new Error(`harmonize exit ${code}`))))
  })
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
