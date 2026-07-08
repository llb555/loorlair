#!/usr/bin/env node
/**
 * Copy per-domain topic seeds from hub → each site in sites.manifest.json.
 *
 *   node scripts/article-pipeline/deploy-topic-seeds.mjs
 */
import fs from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const HUB_ROOT = path.join(__dirname, '../..')
const SEEDS_DIR = path.join(__dirname, 'topic-seeds')

async function main() {
  const manifest = JSON.parse(
    await fs.readFile(path.join(HUB_ROOT, 'sites.manifest.json'), 'utf8'),
  )

  for (const site of manifest.sites || []) {
    const domain = site.domain || site.name
    const src = path.join(SEEDS_DIR, `${domain}.json`)
    const dest = path.join(site.path, 'scripts/article-pipeline/topic-seeds.json')

    try {
      await fs.access(src)
    } catch {
      console.warn(`⚠ No seeds for ${domain} — skip ${site.path}`)
      continue
    }

    await fs.mkdir(path.dirname(dest), { recursive: true })
    await fs.copyFile(src, dest)
    console.log(`✓ ${domain} → ${dest}`)
  }

  console.log('\nDone. Run: npm run article:batch brief')
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
