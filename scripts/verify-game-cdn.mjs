/**
 * Verify every catalog game has index.html on the configured embed CDN.
 *
 * Usage:
 *   node scripts/verify-game-cdn.mjs
 *   GAME_EMBED_BASE=https://games.loot-lair.com node scripts/verify-game-cdn.mjs
 *   node scripts/verify-game-cdn.mjs --sample 10
 */
import gamesData from '../data/games.js'
import { filterDelistedGames } from '../data/delistedGames.js'

const TARGET = (process.env.GAME_EMBED_BASE || process.env.VITE_GAME_EMBED_BASE || 'https://games.loot-lair.com').replace(
  /\/$/,
  ''
)
const SAMPLE = process.argv.includes('--sample')
  ? Number(process.argv[process.argv.indexOf('--sample') + 1]) || 10
  : 0

const catalog = filterDelistedGames(gamesData)
const srcs = [...new Set(catalog.map((g) => g.src).filter(Boolean))]
const list = SAMPLE > 0 ? srcs.slice(0, SAMPLE) : srcs

async function check(src) {
  const url = `${TARGET}${src.startsWith('/') ? src : `/${src}`}/index.html`
  try {
    const res = await fetch(url, { method: 'HEAD', redirect: 'follow' })
    return { src, url, ok: res.ok, status: res.status }
  } catch (err) {
    return { src, url, ok: false, status: err.message }
  }
}

async function main() {
  console.log(`Checking ${list.length} games on ${TARGET}`)
  const failed = []
  let ok = 0

  for (let i = 0; i < list.length; i++) {
    const row = await check(list[i])
    if (row.ok) ok++
    else failed.push(row)
    if ((i + 1) % 20 === 0) process.stdout.write(`\r${i + 1}/${list.length}`)
    await new Promise((r) => setTimeout(r, 40))
  }

  console.log(`\nOK: ${ok}/${list.length}`)
  if (failed.length) {
    console.log('\nMissing or unreachable:')
    for (const row of failed.slice(0, 30)) {
      console.log(`  ${row.status}  ${row.src}  →  ${row.url}`)
    }
    if (failed.length > 30) console.log(`  … and ${failed.length - 30} more`)
    process.exit(1)
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
