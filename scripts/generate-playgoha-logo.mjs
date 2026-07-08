/**
 * Generate Loot-lair Games logo assets (banner, icon, OG, favicons).
 * Run: node scripts/generate-playgoha-logo.mjs
 */
import fs from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.join(__dirname, '..')
const LOGO_DIR = path.join(ROOT, 'public/images/logo')
const PUBLIC = path.join(ROOT, 'public')

const NAV_BG = '#000000'
const ACCENT = '#ff8c00'
const ACCENT_LIGHT = '#ffaa33'

const BANNER_W = 260
const BANNER_H = 88

function gamepadSvg(size, { iconOnly = false } = {}) {
  const s = size
  const pad = s * 0.12
  const bodyW = s - pad * 2
  const bodyH = s * 0.52
  const bodyX = pad
  const bodyY = s * 0.28
  const rx = bodyH * 0.38

  return `
<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 ${s} ${s}">
  <defs>
    <linearGradient id="body" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${ACCENT_LIGHT}"/>
      <stop offset="100%" stop-color="${ACCENT}"/>
    </linearGradient>
    <linearGradient id="grip" x1="0%" y1="50%" x2="100%" y2="50%">
      <stop offset="0%" stop-color="#e67a00"/>
      <stop offset="100%" stop-color="${ACCENT}"/>
    </linearGradient>
  </defs>
  <ellipse cx="${s * 0.22}" cy="${bodyY + bodyH * 0.55}" rx="${s * 0.14}" ry="${bodyH * 0.42}" fill="url(#grip)"/>
  <ellipse cx="${s * 0.78}" cy="${bodyY + bodyH * 0.55}" rx="${s * 0.14}" ry="${bodyH * 0.42}" fill="url(#grip)"/>
  <rect x="${bodyX}" y="${bodyY}" width="${bodyW}" height="${bodyH}" rx="${rx}" fill="url(#body)"/>
  <rect x="${s * 0.24}" y="${bodyY + bodyH * 0.28}" width="${s * 0.14}" height="${s * 0.14}" rx="3" fill="#fff" opacity="0.95"/>
  <circle cx="${s * 0.66}" cy="${bodyY + bodyH * 0.34}" r="${s * 0.045}" fill="#fff" opacity="0.9"/>
  <circle cx="${s * 0.76}" cy="${bodyY + bodyH * 0.48}" r="${s * 0.045}" fill="#fff" opacity="0.75"/>
  ${iconOnly ? '' : ''}
</svg>`
}

function bannerSvg() {
  const iconSize = 72
  const textX = iconSize + 14
  return `
<svg xmlns="http://www.w3.org/2000/svg" width="${BANNER_W}" height="${BANNER_H}" viewBox="0 0 ${BANNER_W} ${BANNER_H}">
  <defs>
    <linearGradient id="body" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${ACCENT_LIGHT}"/>
      <stop offset="100%" stop-color="${ACCENT}"/>
    </linearGradient>
    <linearGradient id="grip" x1="0%" y1="50%" x2="100%" y2="50%">
      <stop offset="0%" stop-color="#e67a00"/>
      <stop offset="100%" stop-color="${ACCENT}"/>
    </linearGradient>
  </defs>
  <g transform="translate(4, ${(BANNER_H - iconSize) / 2})">
    <ellipse cx="16" cy="44" rx="11" ry="18" fill="url(#grip)"/>
    <ellipse cx="56" cy="44" rx="11" ry="18" fill="url(#grip)"/>
    <rect x="8" y="22" width="56" height="36" rx="14" fill="url(#body)"/>
    <rect x="18" y="32" width="14" height="14" rx="3" fill="#fff" opacity="0.95"/>
    <circle cx="50" cy="36" r="4.5" fill="#fff" opacity="0.9"/>
    <circle cx="58" cy="44" r="4.5" fill="#fff" opacity="0.75"/>
  </g>
  <text x="${textX}" y="38" font-family="Roboto, Arial, Helvetica, sans-serif" font-weight="700" font-size="18" fill="#ffffff" letter-spacing="0.3">Loot-lair</text>
  <text x="${textX}" y="64" font-family="Roboto, Arial, Helvetica, sans-serif" font-weight="700" font-size="21" fill="#ffffff" letter-spacing="0.3">Games</text>
</svg>`
}

async function renderSvg(svg, outPath, { width, height, flatten } = {}) {
  let pipeline = sharp(Buffer.from(svg)).png()
  if (width && height) pipeline = pipeline.resize(width, height, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
  if (flatten) pipeline = pipeline.flatten({ background: flatten })
  await fs.mkdir(path.dirname(outPath), { recursive: true })
  await pipeline.toFile(outPath)
}

async function main() {
  const banner = bannerSvg()
  const iconSvg = gamepadSvg(512, { iconOnly: true })

  const logoPath = path.join(LOGO_DIR, 'logo.png')
  const logoFullPath = path.join(LOGO_DIR, 'logo-full.png')
  const logoIconPath = path.join(LOGO_DIR, 'logo-icon.png')
  const logoOgPath = path.join(LOGO_DIR, 'logo-og.png')

  await renderSvg(banner, logoPath, { width: BANNER_W, height: BANNER_H })
  await fs.copyFile(logoPath, logoFullPath)
  await renderSvg(banner, logoOgPath, { width: BANNER_W, height: BANNER_H, flatten: NAV_BG })
  await renderSvg(iconSvg, logoIconPath, { width: 512, height: 512 })

  const iconBuf = await sharp(Buffer.from(iconSvg)).resize(512, 512, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer()

  const faviconSizes = [
    ['favicon.png', 32],
    ['apple-touch-icon.png', 180],
  ]
  for (const [name, size] of faviconSizes) {
    await sharp(iconBuf).resize(size, size, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toFile(path.join(PUBLIC, name))
    console.log('Wrote', name, `${size}×${size}`)
  }

  await sharp(iconBuf).resize(48, 48, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toFile(path.join(PUBLIC, 'favicon.ico'))

  console.log('Wrote public/images/logo/logo.png')
  console.log('Wrote public/images/logo/logo-icon.png')
  console.log('Wrote public/images/logo/logo-og.png')
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
