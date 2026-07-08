#!/usr/bin/env node
/**
 * Push shared article pipeline files from this repo to all sites in sites.manifest.json.
 * Run after updating scripts/article-pipeline/ or shared article tooling.
 *
 *   node scripts/article-pipeline/sync-pipeline-to-sites.mjs
 *   node scripts/article-pipeline/sync-pipeline-to-sites.mjs --dry-run
 */
import fs from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const HUB_ROOT = path.join(__dirname, '../..')

const SHARED_PATHS = [
  'scripts/article-pipeline',
  'scripts/lib/articles-codegen.mjs',
  'scripts/lib/article-dates.mjs',
  'scripts/regenerate-articles-index.mjs',
  'scripts/sync-articles-from-json.mjs',
  'scripts/publish-articles.mjs',
  'content/articles/example.article.json',
]

const NPM_SCRIPTS = {
  'regenerate:articles-index': 'node scripts/regenerate-articles-index.mjs',
  'sync:articles': 'node scripts/sync-articles-from-json.mjs',
  'build:ssr': 'vite build --ssr src/entry-server.js --outDir dist/server',
  'publish:articles': 'node scripts/publish-articles.mjs --sync',
  'publish:articles:fast': 'node scripts/publish-articles.mjs',
  'article:brief': 'node scripts/article-pipeline/daily-article.mjs brief',
  'article:register': 'node scripts/article-pipeline/daily-article.mjs register',
  'article:auto': 'node scripts/article-pipeline/daily-article.mjs auto',
  'article:batch': 'node scripts/article-pipeline/daily-article-batch.mjs',
}

async function copyFile(src, dest, dryRun) {
  await fs.mkdir(path.dirname(dest), { recursive: true })
  if (dryRun) {
    console.log(`  [dry-run] ${path.relative(HUB_ROOT, src)} → ${dest}`)
    return
  }
  await fs.copyFile(src, dest)
}

const PIPELINE_SKIP_FILES = new Set(['topic-seeds.json'])

async function copyDir(srcDir, destDir, dryRun, skipFiles = PIPELINE_SKIP_FILES) {
  await fs.mkdir(destDir, { recursive: true })
  const entries = await fs.readdir(srcDir, { withFileTypes: true })
  for (const ent of entries) {
    if (ent.isFile() && skipFiles.has(ent.name)) continue
    const s = path.join(srcDir, ent.name)
    const d = path.join(destDir, ent.name)
    if (ent.isDirectory()) await copyDir(s, d, dryRun, new Set())
    else await copyFile(s, d, dryRun)
  }
}

async function deploySiteTopicSeeds(site, dryRun) {
  const domain = site.domain || site.name
  const src = path.join(HUB_ROOT, 'scripts/article-pipeline/topic-seeds', `${domain}.json`)
  const dest = path.join(site.path, 'scripts/article-pipeline/topic-seeds.json')
  try {
    await fs.access(src)
    if (dryRun) {
      console.log(`  [dry-run] topic-seeds ${domain}.json → ${dest}`)
      return
    }
    await fs.mkdir(path.dirname(dest), { recursive: true })
    await fs.copyFile(src, dest)
    console.log(`  topic-seeds: ${domain}.json`)
  } catch {
    console.warn(`  topic-seeds: no file for ${domain}`)
  }
}

async function ensureQueueDir(siteRoot, dryRun) {
  const queue = path.join(siteRoot, 'content/articles/queue')
  if (dryRun) {
    console.log(`  [dry-run] mkdir ${queue}`)
    return
  }
  await fs.mkdir(queue, { recursive: true })
}

async function mergePackageScripts(siteRoot, dryRun) {
  const pkgPath = path.join(siteRoot, 'package.json')
  let pkg
  try {
    pkg = JSON.parse(await fs.readFile(pkgPath, 'utf8'))
  } catch {
    console.warn(`  skip package.json (missing): ${siteRoot}`)
    return
  }
  pkg.scripts = { ...pkg.scripts, ...NPM_SCRIPTS }
  if (dryRun) {
    console.log(`  [dry-run] merge npm scripts in ${pkgPath}`)
    return
  }
  await fs.writeFile(pkgPath, `${JSON.stringify(pkg, null, 2)}\n`, 'utf8')
}

async function syncToSite(site, dryRun) {
  const siteRoot = path.resolve(site.path)
  console.log(`\n▶ ${site.name || siteRoot}`)

  for (const rel of SHARED_PATHS) {
    const src = path.join(HUB_ROOT, rel)
    const dest = path.join(siteRoot, rel)
    try {
      const st = await fs.stat(src)
      if (st.isDirectory()) await copyDir(src, dest, dryRun)
      else await copyFile(src, dest, dryRun)
    } catch (e) {
      console.warn(`  skip ${rel}: ${e.message}`)
    }
  }

  await ensureQueueDir(siteRoot, dryRun)
  await mergePackageScripts(siteRoot, dryRun)
  await deploySiteTopicSeeds(site, dryRun)
}

async function main() {
  const dryRun = process.argv.includes('--dry-run')
  const manifestPath = path.join(HUB_ROOT, 'sites.manifest.json')
  const manifest = JSON.parse(await fs.readFile(manifestPath, 'utf8'))
  const sites = manifest.sites || []

  if (!sites.length) throw new Error('sites.manifest.json has no sites')

  console.log(`Sync pipeline to ${sites.length} site(s)${dryRun ? ' (dry-run)' : ''}…`)

  for (const site of sites) {
    await syncToSite(site, dryRun)
  }

  console.log('\nDone. Each site still needs its own articles.portal.json and topic-seeds.json.')
}

main().catch((e) => {
  console.error(e.message || e)
  process.exit(1)
})
