/**
 * Mirror HTML5 game folders from a source CDN into public/ for same-origin hosting.
 *
 * Usage:
 *   node scripts/sync-game-embeds.mjs
 *   SOURCE=https://games.hhxzhd.xyz OUT=release/game-cdn node scripts/sync-game-embeds.mjs
 *   node scripts/sync-game-embeds.mjs --sample 5
 *
 * After sync, game folders live under public/ (e.g. public/ttt/index.html) and ship with the site.
 * Paths must match games.js `src`, e.g. /ttt/index.html.
 */
import fs from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'
import gamesData from '../data/games.js'
import { filterDelistedGames } from '../data/delistedGames.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.join(__dirname, '..')

const SOURCE = (process.env.SOURCE || 'https://games.hhxzhd.xyz').replace(/\/$/, '')
const OUT = path.resolve(process.env.OUT || path.join(ROOT, 'public'))
const SAMPLE = process.argv.includes('--sample')
  ? Number(process.argv[process.argv.indexOf('--sample') + 1]) || 5
  : 0
const DELAY_MS = Number(process.env.SYNC_DELAY_MS || 120)

const catalog = filterDelistedGames(gamesData)
const srcs = [...new Set(catalog.map((g) => g.src).filter(Boolean))]
const list = SAMPLE > 0 ? srcs.slice(0, SAMPLE) : srcs

const ASSET_RE = /(?:href|src)=["']([^"'#?]+)["']/gi

function relPathsFromHtml(html, basePath) {
  const found = new Set(['index.html'])
  let m
  while ((m = ASSET_RE.exec(html))) {
    let ref = m[1].trim()
    if (!ref || ref.startsWith('http') || ref.startsWith('//') || ref.startsWith('data:')) continue
    ref = ref.replace(/^\.\//, '')
    if (ref.includes('..')) continue
    found.add(ref)
    if (ref.endsWith('/')) found.add(`${ref}index.html`)
  }
  // Common Unity / HTML5 bundle paths referenced indirectly
  for (const hint of ['Build/', 'TemplateData/', 'StreamingAssets/']) {
    if (html.includes(hint)) found.add(hint)
  }
  return [...found]
}

async function downloadFile(url, dest) {
  const res = await fetch(url, { redirect: 'follow' })
  if (!res.ok) return false
  await fs.mkdir(path.dirname(dest), { recursive: true })
  await fs.writeFile(dest, Buffer.from(await res.arrayBuffer()))
  return true
}

async function mirrorGame(src) {
  const slug = src.replace(/^\//, '')
  const baseUrl = `${SOURCE}${src.startsWith('/') ? src : `/${src}`}/`
  const outDir = path.join(OUT, slug)
  const indexUrl = `${baseUrl}index.html`
  const indexDest = path.join(outDir, 'index.html')

  let html
  try {
    const res = await fetch(indexUrl, { redirect: 'follow' })
    if (!res.ok) return { src, ok: false, reason: `index ${res.status}` }
    html = await res.text()
    await fs.mkdir(outDir, { recursive: true })
    await fs.writeFile(indexDest, html, 'utf8')
  } catch (err) {
    return { src, ok: false, reason: err.message }
  }

  const refs = relPathsFromHtml(html, src)
  let assets = 1
  let misses = 0

  for (const ref of refs) {
    if (ref === 'index.html') continue
    const url = `${baseUrl}${ref}`
    const dest = path.join(outDir, ref)
    try {
      const ok = await downloadFile(url, dest)
      if (ok) assets++
      else misses++
    } catch {
      misses++
    }
    await new Promise((r) => setTimeout(r, 20))
  }

  return { src, ok: true, assets, misses }
}

async function main() {
  console.log(`Source: ${SOURCE}`)
  console.log(`Output: ${OUT}`)
  console.log(`Games:  ${list.length}\n`)

  await fs.mkdir(OUT, { recursive: true })

  let ok = 0
  const failed = []

  for (let i = 0; i < list.length; i++) {
    const row = await mirrorGame(list[i])
    if (row.ok) {
      ok++
      console.log(`✓ ${row.src} (${row.assets} files${row.misses ? `, ${row.misses} optional miss` : ''})`)
    } else {
      failed.push(row)
      console.log(`✗ ${row.src} — ${row.reason}`)
    }
    await new Promise((r) => setTimeout(r, DELAY_MS))
  }

  console.log(`\nDone: ${ok}/${list.length} game folders in ${OUT}`)
  if (failed.length) {
    console.log(`${failed.length} failed — fix source access or upload manually.`)
    process.exit(1)
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
