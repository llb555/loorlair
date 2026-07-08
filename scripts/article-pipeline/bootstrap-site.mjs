#!/usr/bin/env node
/**
 * First-time setup for one portal site.
 *
 *   node scripts/article-pipeline/bootstrap-site.mjs --root=/path/to/site \
 *     --name="Site Name" --domain=example.com
 */
import fs from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const HUB_ROOT = path.join(__dirname, '../..')

function parseArgs(argv) {
  const out = { root: '', name: '', domain: '' }
  for (const a of argv) {
    if (a.startsWith('--root=')) out.root = a.slice(7)
    else if (a.startsWith('--name=')) out.name = a.slice(7)
    else if (a.startsWith('--domain=')) out.domain = a.slice(9)
  }
  return out
}

async function main() {
  const args = parseArgs(process.argv.slice(2))
  if (!args.root || !args.name || !args.domain) {
    console.error('Usage: bootstrap-site.mjs --root=... --name=... --domain=...')
    process.exit(1)
  }

  const siteRoot = path.resolve(args.root)
  const portalJson = {
    layout: 'modular-js',
    siteName: args.name,
    siteDomain: args.domain,
    articlesDir: 'data/articles',
    articlesIndex: 'data/articles/index.js',
    categoriesFile: 'data/articles/categories.js',
    mediaFile: 'data/articles/media.js',
    gamesCatalog: 'data/games.js',
    siteConfig: 'src/config/site.js',
    contentQueueDir: 'content/articles/queue',
    topicSeedsFile: 'scripts/article-pipeline/topic-seeds.json',
    guideCtaHeading: 'Try it on {siteName} today',
  }

  await fs.mkdir(path.join(siteRoot, 'content/articles/queue'), { recursive: true })
  await fs.writeFile(
    path.join(siteRoot, 'articles.portal.json'),
    `${JSON.stringify(portalJson, null, 2)}\n`,
    'utf8',
  )

  console.log(`Created articles.portal.json in ${siteRoot}`)
  console.log('Next:')
  console.log(`  1. Add site to ${path.join(HUB_ROOT, 'sites.manifest.json')}`)
  console.log('  2. node scripts/article-pipeline/sync-pipeline-to-sites.mjs')
  console.log('  3. cd site && npm run build   # once')
  console.log('  4. npm run article:brief')
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
