/**
 * Download side-menu category icons from hhxzhd.xyz
 */
import fs from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'
import { THEME } from '../data/theme.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const OUT = path.join(__dirname, '..', 'public', 'images', 'icon')
const BASE = 'https://hhxzhd.xyz/images/icon'

const FILES = [
  'Home.svg',
  'Action.svg',
  'Adventure.svg',
  'Casual.svg',
  'Puzzle.svg',
  'Clicker.svg',
  'Driving.svg',
  'Shooting.svg',
  'Eliminate.svg',
  'Agile.svg',
  'Leisure.svg',
  'Card.svg',
  'Sports.svg',
]

const ICON_COLOR = THEME.categoryIcon

/** Brand color + solid fills (gradients break in <img> when many SVGs share one page). */
export function harmonizeIconSvg(text) {
  let out = text
    .replaceAll(THEME.legacyPink, ICON_COLOR)
    .replaceAll(THEME.legacyPink.toLowerCase(), ICON_COLOR)
    .replaceAll(THEME.legacyOrange, ICON_COLOR)
    .replaceAll(THEME.legacyOrange.toLowerCase(), ICON_COLOR)
  out = out.replace(/\bfill="url\(#paint[^"]+\)"/g, `fill="${ICON_COLOR}"`)
  out = out.replace(
    /\bstop-color="(?:#FC50B4|#fc50b4|#FF8C00|#ff8c00)"/gi,
    `stop-color="${ICON_COLOR}"`,
  )
  return out
}

async function harmonizeLocal() {
  let updated = 0
  for (const file of FILES) {
    const filePath = path.join(OUT, file)
    try {
      const raw = await fs.readFile(filePath, 'utf8')
      const next = harmonizeIconSvg(raw)
      if (next !== raw) {
        await fs.writeFile(filePath, next)
        updated++
      }
    } catch {
      console.warn(`skip ${file} (missing)`)
    }
  }
  console.log(`Harmonized ${updated} local category icons in public/images/icon/`)
}

async function downloadRemote() {
  await fs.mkdir(OUT, { recursive: true })
  let ok = 0
  for (const file of FILES) {
    const res = await fetch(`${BASE}/${file}`)
    if (!res.ok) {
      console.warn(`skip ${file} (${res.status})`)
      continue
    }
    const raw = Buffer.from(await res.arrayBuffer()).toString('utf8')
    await fs.writeFile(path.join(OUT, file), harmonizeIconSvg(raw))
    ok++
  }
  console.log(`Downloaded ${ok}/${FILES.length} category icons to public/images/icon/`)
}

async function main() {
  if (process.argv.includes('--local')) {
    await harmonizeLocal()
    return
  }
  await downloadRemote()
}

main()
