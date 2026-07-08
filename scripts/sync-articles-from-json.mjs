#!/usr/bin/env node
/**
 * Sync editorial articles from content/articles/*.json → data/articles/*.js
 * Updates categories.js + media.js cover entries when present in JSON.
 *
 * Usage (project root):
 *   node scripts/sync-articles-from-json.mjs
 *   node scripts/sync-articles-from-json.mjs --dry-run
 *
 * JSON schema: see content/articles/example.article.json
 */
import fs from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'
import {
  loadJsonDrafts,
  mergeCategoryMap,
  mergeMediaCovers,
  renderArticleModule,
  listArticleSlugs,
} from './lib/articles-codegen.mjs'
import { validateArticleDates } from './lib/article-dates.mjs'
import { regenerateArticlesIndex } from './regenerate-articles-index.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.join(__dirname, '..')
const CONTENT_DIR = path.join(ROOT, 'content', 'articles')
const ARTICLES_DIR = path.join(ROOT, 'data', 'articles')
const CATEGORIES_FILE = path.join(ARTICLES_DIR, 'categories.js')
const MEDIA_FILE = path.join(ARTICLES_DIR, 'media.js')

const dryRun = process.argv.includes('--dry-run')

async function main() {
  const drafts = await loadJsonDrafts(CONTENT_DIR)
  if (!drafts.length) {
    console.log('No JSON drafts in content/articles/ — nothing to sync.')
    console.log('Add files like content/articles/my-slug.json (see example.article.json).')
    return
  }

  const categoryPatch = {}
  const mediaPatch = {}
  let written = 0

  for (const draft of drafts) {
    if (!draft.slug) {
      console.warn('Skip draft without slug:', draft.title || '(untitled)')
      continue
    }
    const dates = validateArticleDates(draft)
    if (!dates.ok) {
      throw new Error(
        `${draft.slug}: invalid dates — ${dates.errors.join('; ')}`,
      )
    }
    if (draft.category) categoryPatch[draft.slug] = draft.category
    if (draft.cover) mediaPatch[draft.slug] = { cover: draft.cover }

    const outPath = path.join(ARTICLES_DIR, `${draft.slug}.js`)
    const source = renderArticleModule(draft)
    if (dryRun) {
      console.log(`[dry-run] would write ${path.relative(ROOT, outPath)}`)
    } else {
      await fs.writeFile(outPath, source, 'utf8')
      console.log(`Wrote ${path.relative(ROOT, outPath)}`)
    }
    written += 1
  }

  if (Object.keys(categoryPatch).length) {
    const categoriesSource = await fs.readFile(CATEGORIES_FILE, 'utf8')
    const existing = { ...parseCategoryMap(categoriesSource), ...categoryPatch }
    const merged = mergeCategoryMap(categoriesSource, existing)
    if (dryRun) {
      console.log(`[dry-run] would update ${path.relative(ROOT, CATEGORIES_FILE)}`)
    } else {
      await fs.writeFile(CATEGORIES_FILE, merged, 'utf8')
      console.log(`Updated ${path.relative(ROOT, CATEGORIES_FILE)}`)
    }
  }

  if (Object.keys(mediaPatch).length) {
    const mediaSource = await fs.readFile(MEDIA_FILE, 'utf8')
    const merged = mergeMediaCovers(mediaSource, mediaPatch)
    if (dryRun) {
      console.log(`[dry-run] would update ${path.relative(ROOT, MEDIA_FILE)}`)
    } else {
      await fs.writeFile(MEDIA_FILE, merged, 'utf8')
      console.log(`Updated ${path.relative(ROOT, MEDIA_FILE)}`)
    }
  }

  if (!dryRun && written > 0) {
    const n = await regenerateArticlesIndex()
    console.log(`Regenerated data/articles/index.js (${n} articles)`)
  }

  const slugs = await listArticleSlugs(ARTICLES_DIR)
  console.log(`\nDone: ${written} JSON → JS, ${slugs.length} article modules total.`)
  console.log('Next: npm run publish:articles  (sitemap + prerender articles)')
}

function parseCategoryMap(source) {
  const m = source.match(/ARTICLE_CATEGORY_BY_SLUG = \{([\s\S]*?)\n\}/)
  if (!m) return {}
  const out = {}
  for (const line of m[1].split('\n')) {
    const hit = line.match(/^\s*'([^']+)':\s*'([^']+)'/)
    if (hit) out[hit[1]] = hit[2]
    const hit2 = line.match(/^\s*"([^"]+)":\s*"([^"]+)"/)
    if (hit2) out[hit2[1]] = hit2[2]
  }
  return out
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
