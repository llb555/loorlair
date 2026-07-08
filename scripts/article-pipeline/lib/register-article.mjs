import fs from 'fs/promises'
import path from 'path'
import {
  mergeCategoryMap,
  mergeMediaCovers,
  renderArticleModule,
} from '../../lib/articles-codegen.mjs'
import { regenerateArticlesIndex } from '../../regenerate-articles-index.mjs'
import { validateArticleDates } from '../../lib/article-dates.mjs'
import { validateArticleSafety } from './safety.mjs'
import { loadUsedMediaIds } from './used-media.mjs'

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

async function verifyCoverUrl(cover) {
  if (!cover?.url) return { ok: false, reason: 'missing cover.url' }
  try {
    const res = await fetch(cover.url, { method: 'HEAD' })
    if (!res.ok) return { ok: false, reason: `cover URL returned ${res.status}` }
  } catch (e) {
    return { ok: false, reason: e.message }
  }
  return { ok: true }
}

/**
 * Register one humanized article JSON into modular-js layout.
 * @param {object} portal
 * @param {object} article
 */
export async function registerArticle(portal, article) {
  if (!article?.slug) throw new Error('Article missing slug')

  const safety = validateArticleSafety(article)
  if (!safety.ok) {
    throw new Error(`Safety check failed: ${safety.hits.join(', ')}`)
  }

  const dates = validateArticleDates(article)
  if (!dates.ok) {
    throw new Error(`Date check failed: ${dates.errors.join('; ')}`)
  }

  if (article.cover) {
    const used = await loadUsedMediaIds(portal.mediaFile)
    const idMatch = article.cover.url?.match(/photos\/(\d+)\//)
    if (idMatch && used.all.has(idMatch[1])) {
      throw new Error(`Cover photo ID ${idMatch[1]} already used on this site`)
    }
    const coverOk = await verifyCoverUrl(article.cover)
    if (!coverOk.ok) throw new Error(`Cover invalid: ${coverOk.reason}`)
  } else {
    throw new Error('Article must include a cover image (family-safe Pexels/Unsplash)')
  }

  const outPath = path.join(portal.articlesDir, `${article.slug}.js`)
  await fs.writeFile(outPath, renderArticleModule(article), 'utf8')

  if (article.category) {
    const categoriesSource = await fs.readFile(portal.categoriesFile, 'utf8')
    const merged = mergeCategoryMap(categoriesSource, {
      ...parseCategoryMap(categoriesSource),
      [article.slug]: article.category,
    })
    await fs.writeFile(portal.categoriesFile, merged, 'utf8')
  }

  const mediaSource = await fs.readFile(portal.mediaFile, 'utf8')
  const mediaMerged = mergeMediaCovers(mediaSource, {
    [article.slug]: { cover: article.cover },
  })
  await fs.writeFile(portal.mediaFile, mediaMerged, 'utf8')

  await regenerateArticlesIndex()

  return { slug: article.slug, path: outPath }
}
