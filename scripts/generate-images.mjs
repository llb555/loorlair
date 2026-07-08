/**
 * Generates placeholder images for paths referenced in games.js.
 * Uses sharp to render SVG → png under public/.
 */
import fs from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'
import sharp from 'sharp'
import gamesData from '../data/games.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const PUBLIC = path.join(__dirname, '..', 'public')

const GAME_TYPE_COLORS = {
  Eliminate: ['#c2185b', '#e91e63'],
  Action: ['#b71c1c', '#f44336'],
  Agile: ['#00695c', '#26a69a'],
  Leisure: ['#6a1b9a', '#ab47bc'],
  Puzzle: ['#1565c0', '#42a5f5'],
  Card: ['#4a148c', '#7b1fa2'],
  Adventure: ['#e65100', '#ff9800'],
  Clicker: ['#2e7d32', '#66bb6a'],
  Shooting: ['#37474f', '#78909c'],
  Casual: ['#00838f', '#26c6da'],
  Sports: ['#558b2f', '#9ccc65'],
}

function escapeXml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function gameIconSvg({ name, type, size }) {
  const colors = GAME_TYPE_COLORS[type] || ['#e91e8c', '#9c27b0']
  const [c1, c2] = colors
  const initial = (name.match(/[A-Za-z0-9]/) || ['?'])[0].toUpperCase()
  const fontSize = size * 0.38
  const nameSize = Math.max(10, size * 0.09)
  const shortName = name.length > 14 ? name.slice(0, 12) + '…' : name

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <defs>
    <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:${c1}"/>
      <stop offset="100%" style="stop-color:${c2}"/>
    </linearGradient>
  </defs>
  <rect width="${size}" height="${size}" rx="${size * 0.18}" fill="url(#g)"/>
  <circle cx="${size * 0.5}" cy="${size * 0.42}" r="${size * 0.22}" fill="rgba(255,255,255,0.15)"/>
  <text x="${size * 0.5}" y="${size * 0.52}" text-anchor="middle" font-family="Arial Black, sans-serif" font-size="${fontSize}" font-weight="bold" fill="white">${initial}</text>
  <text x="${size * 0.5}" y="${size * 0.88}" text-anchor="middle" font-family="Arial" font-size="${nameSize}" fill="rgba(255,255,255,0.9)">${escapeXml(shortName)}</text>
</svg>`
}

async function ensureDir(filePath) {
  await fs.mkdir(path.dirname(filePath), { recursive: true })
}

async function writeFromSvg(svg, destPath, format, size) {
  await ensureDir(destPath)
  let pipeline = sharp(Buffer.from(svg))
  if (size?.width || size?.height) {
    pipeline = pipeline.resize(size.width, size.height, { fit: 'cover' })
  }
  if (format === 'webp') {
    await pipeline.webp({ quality: 82 }).toFile(destPath)
  } else {
    await pipeline.png({ quality: 90 }).toFile(destPath)
  }
}

async function generateGameImages() {
  const tasks = []
  const sizes = {
    icon: 256,
    icon_85: 85,
    icon_193: 193,
    icon_520: 520,
    icon_v_230: 230,
  }

  for (const game of gamesData) {
    for (const [key, px] of Object.entries(sizes)) {
      const rel = game[key]
      if (!rel) continue
      const dest = path.join(PUBLIC, rel.replace(/^\//, ''))
      tasks.push(async () => {
        const svg = gameIconSvg({ name: game.name, type: game.type, size: px })
        await writeFromSvg(svg, dest, 'png', { width: px, height: px })
      })
    }
  }
  return tasks
}

async function runPool(tasks, concurrency = 24) {
  let i = 0
  let done = 0
  const total = tasks.length

  async function worker() {
    while (i < total) {
      const idx = i++
      await tasks[idx]()
      done++
      if (done % 50 === 0 || done === total) {
        process.stdout.write(`\r  ${done}/${total}`)
      }
    }
  }

  await Promise.all(Array.from({ length: concurrency }, worker))
  process.stdout.write('\n')
}

async function main() {
  const withGames = process.argv.includes('--games')

  if (withGames) {
    console.log('Generating game placeholder images (will overwrite real icons)...')
    const gameTasks = await generateGameImages()
    await runPool(gameTasks)
  } else {
    console.log('Skipped game icons. Run "npm run fetch:icons" for real game thumbnails.')
  }

  console.log('Done.')
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
