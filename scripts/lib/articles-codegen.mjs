/**
 * Generate data/articles/*.js from JSON drafts (content/articles/*.json).
 */
import fs from 'fs/promises'
import path from 'path'

const SKIP_FILES = new Set([
  'index.js',
  'categories.js',
  'media.js',
  'shared.js',
  'arttopic-manifest.js',
  'editors-choice-manifest.js',
  'arttopic-expansions.js',
])

export function isArticleSourceFile(name) {
  return name.endsWith('.js') && !SKIP_FILES.has(name)
}

export function slugFromJsonFile(name) {
  return name.replace(/\.json$/i, '')
}

/** @param {object} article */
export function renderArticleModule(article) {
  const { cover: _cover, category: _category, ...rest } = article
  const fields = []

  for (const [key, value] of Object.entries(rest)) {
    if (key === 'author') {
      fields.push('  author: ARTICLE_AUTHOR,')
      continue
    }
    if (key === 'editorialNote') {
      fields.push('  editorialNote: ARTICLE_EDITORIAL_NOTE,')
      continue
    }
    fields.push(`  ${key}: ${JSON.stringify(value, null, 2).replace(/\n/g, '\n  ')},`)
  }

  return `import { ARTICLE_AUTHOR, ARTICLE_EDITORIAL_NOTE } from './shared.js'

export default {
${fields.join('\n')}
}
`
}

/**
 * Merge cover entries into ARTICLE_MEDIA block (JSON source only).
 * @param {string} mediaSource
 * @param {Record<string, { cover: object }>} entries
 */
export function mergeMediaCovers(mediaSource, entries) {
  let out = mediaSource
  for (const [slug, { cover }] of Object.entries(entries)) {
    if (!cover?.url) continue
    const block = `  ${JSON.stringify(slug)}: {
    cover: {
      url: ${JSON.stringify(cover.url)},
      credit: ${JSON.stringify(cover.credit || '')},
      alt: ${JSON.stringify(cover.alt || '')},
    },
  },`
    const key = `"${slug}"`
    if (out.includes(key)) {
      const re = new RegExp(
        `${JSON.stringify(slug)}:\\s*\\{[\\s\\S]*?cover:\\s*\\{[\\s\\S]*?\\},\\s*\\},`,
        'm',
      )
      out = re.test(out) ? out.replace(re, block.trimEnd()) : out
    } else {
      out = out.replace(
        'export const ARTICLE_MEDIA = {',
        `export const ARTICLE_MEDIA = {\n${block}`,
      )
    }
  }
  return out
}

/**
 * Regenerate ARTICLE_CATEGORY_BY_SLUG from slug → category map.
 * @param {string} categoriesSource
 * @param {Record<string, string>} slugToCategory
 */
export function mergeCategoryMap(categoriesSource, slugToCategory) {
  const lines = Object.entries(slugToCategory)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([slug, cat]) => `  ${JSON.stringify(slug)}: ${JSON.stringify(cat)},`)
  const block = lines.join('\n')
  return categoriesSource.replace(
    /export const ARTICLE_CATEGORY_BY_SLUG = \{[\s\S]*?\n\}/,
    `export const ARTICLE_CATEGORY_BY_SLUG = {\n${block}\n}`,
  )
}

/**
 * @param {string} articlesDir
 * @returns {Promise<string[]>}
 */
export async function listArticleSlugs(articlesDir) {
  const names = await fs.readdir(articlesDir)
  return names
    .filter(isArticleSourceFile)
    .map((n) => n.replace(/\.js$/, ''))
    .sort()
}

/**
 * @param {string} root project root
 */
export async function loadJsonDrafts(contentDir) {
  let names = []
  try {
    names = await fs.readdir(contentDir)
  } catch {
    return []
  }
  const drafts = []
  for (const name of names.filter((n) => n.endsWith('.json') && n !== 'example.article.json')) {
    const raw = await fs.readFile(path.join(contentDir, name), 'utf8')
    drafts.push(JSON.parse(raw))
  }
  return drafts
}
