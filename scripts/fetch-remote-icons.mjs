/**
 * Download game icons/videos from the embed CDN into public/ (optional — run after generate:images).
 *
 * Usage:
 *   npm run fetch:icons
 *   SOURCE=https://games.hhxzhd.xyz npm run fetch:icons   # one-time migration from legacy CDN
 */
import fs from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'
import gamesData from '../data/games.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const PUBLIC = path.join(__dirname, '..', 'public')
const BASE = (process.env.SOURCE || process.env.VITE_GAME_EMBED_BASE || process.env.GAME_EMBED_BASE || 'https://games.loot-lair.com').replace(
  /\/$/,
  ''
)

const keys = ['icon', 'icon_85', 'icon_193', 'icon_520', 'icon_v_230', 'video']

async function download(rel) {
  const dest = path.join(PUBLIC, rel.replace(/^\//, ''))
  const url = `${BASE}${rel}`
  try {
    const res = await fetch(url)
    if (!res.ok) return false
    await fs.mkdir(path.dirname(dest), { recursive: true })
    await fs.writeFile(dest, Buffer.from(await res.arrayBuffer()))
    return true
  } catch {
    return false
  }
}

async function main() {
  const paths = new Set()
  for (const g of gamesData) {
    for (const k of keys) {
      if (g[k]) paths.add(g[k])
    }
  }

  const list = [...paths]
  let ok = 0
  let i = 0

  for (const rel of list) {
    if (await download(rel)) ok++
    i++
    if (i % 20 === 0) process.stdout.write(`\r${i}/${list.length} (${ok} ok)`)
    await new Promise((r) => setTimeout(r, 80))
  }
  console.log(`\nDownloaded ${ok}/${list.length} icons from ${BASE}`)
}

main()
