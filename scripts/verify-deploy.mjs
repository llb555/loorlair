/**
 * Post-build / pre-upload checks for static deploy (loot-lair.com).
 *
 * Usage:
 *   node scripts/verify-deploy.mjs
 *   SITE_URL=https://loot-lair.com node scripts/verify-deploy.mjs --live
 */
import fs from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.join(__dirname, '..')
const DIST = path.join(ROOT, 'dist')
const STAGING = path.join(ROOT, 'release', 'staging')

const SITE_URL = (process.env.SITE_URL || 'https://loot-lair.com').replace(/\/$/, '')
const LIVE = process.argv.includes('--live')

const LOCAL_PATHS = [
  '/',
  '/about',
  '/privacy',
  '/terms',
  '/articles',
  '/games',
  '/games/play/ttt',
  '/sitemap.xml',
  '/robots.txt',
]

function targetDir() {
  return process.argv.includes('--staging') ? STAGING : DIST
}

async function readText(filePath) {
  try {
    return await fs.readFile(filePath, 'utf8')
  } catch {
    return null
  }
}

async function verifyLocal(dir) {
  const errors = []
  const warnings = []

  const robots = await readText(path.join(dir, 'robots.txt'))
  if (!robots) {
    errors.push('Missing robots.txt')
  } else if (!robots.includes(`${SITE_URL}/sitemap.xml`)) {
    errors.push(`robots.txt must reference Sitemap: ${SITE_URL}/sitemap.xml`)
  }
  if (robots?.includes('llgame.xyz')) {
    errors.push('robots.txt still references legacy llgame.xyz')
  }

  const sitemap = await readText(path.join(dir, 'sitemap.xml'))
  if (!sitemap?.includes('<loc>')) {
    errors.push('sitemap.xml empty or invalid')
  }

  try {
    await fs.access(path.join(dir, 'games', 'play', 'ttt', 'index.html'))
  } catch {
    errors.push('Missing prerendered game page: games/play/ttt/index.html')
  }

  return { errors, warnings }
}

async function verifyLive() {
  const errors = []
  const warnings = []
  const ua = 'Mozilla/5.0 (compatible; LootLairDeployVerify/1.0)'

  for (const p of LOCAL_PATHS) {
    const url = `${SITE_URL}${p}`
    try {
      const res = await fetch(url, {
        headers: { 'User-Agent': ua },
        redirect: 'follow',
      })
      if (res.status !== 200) {
        errors.push(`${url} → HTTP ${res.status}`)
        continue
      }
      if (p === '/robots.txt') {
        const body = await res.text()
        if (!body.includes(`${SITE_URL}/sitemap.xml`)) {
          errors.push(`Live robots.txt missing ${SITE_URL}/sitemap.xml`)
        }
        if (body.includes('llgame.xyz')) {
          errors.push('Live robots.txt still references llgame.xyz')
        }
      }
      if (p === '/sitemap.xml') {
        const contentType = res.headers.get('content-type') || ''
        const body = await res.text()
        if (!contentType.includes('xml')) {
          errors.push(`Live sitemap.xml has unexpected Content-Type: ${contentType}`)
        }
        if (!body.includes('<urlset') || !body.includes('<loc>')) {
          errors.push('Live sitemap.xml is not a valid sitemap document')
        }
        if (body.includes('<!doctype html') || body.includes('<div id="app"')) {
          errors.push('Live sitemap.xml appears to be serving the SPA HTML shell')
        }
      }
    } catch (err) {
      errors.push(`${url} → ${err?.message || err}`)
    }
  }

  return { errors, warnings }
}

async function main() {
  const dir = targetDir()
  console.log(`Verifying deploy package: ${path.relative(ROOT, dir)}`)
  console.log(`Site URL: ${SITE_URL}\n`)

  const local = await verifyLocal(dir)
  let errors = [...local.errors]
  let warnings = [...local.warnings]

  if (LIVE) {
    console.log('Live URL checks…')
    const remote = await verifyLive()
    errors = errors.concat(remote.errors)
    warnings = warnings.concat(remote.warnings)
  }

  for (const w of warnings) console.warn(`⚠ ${w}`)
  for (const e of errors) console.error(`✗ ${e}`)

  if (errors.length) {
    console.error(`\nFailed: ${errors.length} error(s)`)
    process.exit(1)
  }

  console.log(`\nOK — ${LOCAL_PATHS.length} paths${LIVE ? ' (local + live)' : ' (local)'}`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
