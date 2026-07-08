import articlesData from '../../data/articles.js'
import {
  ARTICLE_CATEGORIES,
  getArticleCategoryLabel,
} from '../../data/articles/categories.js'
import { findGameByPath } from './games.js'
import { articleReadingMinutes } from './articleContent.js'
import { getSiteBaseUrl } from './siteUrl.js'

export { articlesData, ARTICLE_CATEGORIES }

export function findArticleBySlug(slug) {
  if (!slug) return null
  return articlesData.find((a) => a.slug === slug) ?? null
}

/** @param {object} article */
export function articleSortDate(article) {
  return article?.updatedAt || article?.publishedAt || ''
}

export function sortArticlesNewest(list = articlesData) {
  return [...list].sort(
    (a, b) => new Date(articleSortDate(b)) - new Date(articleSortDate(a))
  )
}

/**
 * @param {string} isoDate
 * @param {{ month?: 'short' | 'long' }} [options]
 */
export function formatArticleDate(isoDate, { month = 'long' } = {}) {
  if (!isoDate) return ''
  try {
    return new Date(isoDate).toLocaleDateString('en-US', {
      year: 'numeric',
      month,
      day: 'numeric',
    })
  } catch {
    return isoDate
  }
}

/** @param {object} article */
export function articleDateLine(article, { month = 'long' } = {}) {
  if (!article?.publishedAt) return ''
  const published = formatArticleDate(article.publishedAt, { month })
  const updated =
    article.updatedAt &&
    article.updatedAt !== article.publishedAt &&
    formatArticleDate(article.updatedAt, { month })
  if (updated) return `Published ${published} · Updated ${updated}`
  return published
}

export function featuredArticles(limit = 4) {
  const featured = articlesData.filter((a) => a.featured)
  const ordered = sortArticlesNewest(featured)
  if (ordered.length >= limit) return ordered.slice(0, limit)
  const rest = sortArticlesNewest(
    articlesData.filter((a) => !a.featured)
  )
  return [...ordered, ...rest].slice(0, limit)
}

export function allArticlesSorted() {
  return sortArticlesNewest(articlesData)
}

export function filterArticles(query, categoryId = '') {
  let list = allArticlesSorted()
  const cat = String(categoryId || '').trim()
  if (cat) {
    list = list.filter((a) => a.category === cat)
  }
  const q = String(query || '')
    .trim()
    .toLowerCase()
  if (!q) return list
  return list.filter(
    (a) =>
      a.title.toLowerCase().includes(q) ||
      a.excerpt.toLowerCase().includes(q) ||
      a.slug.toLowerCase().includes(q) ||
      getArticleCategoryLabel(a.category).toLowerCase().includes(q)
  )
}

export function articleCategoryLabel(article) {
  if (!article?.category) return ''
  return getArticleCategoryLabel(article.category)
}

export function spotlightArticle() {
  const featured = sortArticlesNewest(articlesData.filter((a) => a.featured))
  return featured[0] || allArticlesSorted()[0] || null
}

function resolvePublicUrl(path) {
  if (!path) return ''
  if (path.startsWith('http://') || path.startsWith('https://')) return path
  const normalized = path.startsWith('/') ? path : `/${path}`
  const base = getSiteBaseUrl()
  return base ? `${base}${normalized}` : normalized
}

/**
 * Hero / list thumbnail URL. Independent of games unless `relatedGameSrc` is only used for play CTA.
 * @param {object} article
 * @returns {string}
 */
export function articleCoverUrl(article) {
  if (!article) return ''
  if (article.coverImage) return resolvePublicUrl(article.coverImage)
  return ''
}

/** True for local placeholder icons or Funme Games CDN game art (square icon PNGs). */
export function articleCoverIsIcon(url) {
  if (!url) return false
  if (!url.startsWith('http')) return true
  return /\/[^/]+\/icon(_[^/]+)?\.png/i.test(url) || /games\.[^/]+\/[^/]+\/icon(_[^/]+)?\.png/i.test(url)
}

/**
 * Optional linked game for “Play related game” (only when explicitly set).
 * @param {object} article
 */
export function articleRelatedGame(article) {
  const src = article?.relatedGameSrc
  if (!src) return null
  return findGameByPath(src.replace(/^\//, ''))
}

/** @deprecated Use articleRelatedGame */
export function articleCoverGame(article) {
  return articleRelatedGame(article)
}

export function articleRoute(article) {
  return { name: 'article-detail', params: { slug: article.slug } }
}

/** Other articles for detail page (newest first, excludes current). */
export function otherArticles(currentSlug, limit = 4) {
  return allArticlesSorted()
    .filter((a) => a.slug && a.slug !== currentSlug)
    .slice(0, limit)
}

/**
 * Related articles: same category first, then newest from other categories.
 * @param {string} currentSlug
 * @param {number} [limit]
 */
export function relatedArticles(currentSlug, limit = 4) {
  const current = findArticleBySlug(currentSlug)
  const pool = allArticlesSorted().filter((a) => a.slug && a.slug !== currentSlug)
  if (!current?.category) return pool.slice(0, limit)

  const same = pool.filter((a) => a.category === current.category)
  const rest = pool.filter((a) => a.category !== current.category)
  return [...same, ...rest].slice(0, limit)
}

/** @param {object} article */
export function articleReadingLabel(article) {
  return `${articleReadingMinutes(article)} min read`
}

/** Game src path (no leading slash) → matching guide article slug. */
const GAME_GUIDE_ARTICLE_BY_SRC = {
  ttt: 'parkour-jumping-browser-games',
  hxdtz: 'sports-mini-games-browser-collection',
  ssdxc: 'parent-child-friendly-html5-games',
  jksz: 'logic-puzzle-html5-games',
  chdzz: 'same-screen-party-browser-games',
  mmsz: 'logic-puzzle-html5-games',
  jjllk: 'lightweight-casual-puzzle-html5-games',
  'stick-soldier': 'parkour-jumping-browser-games',
}

/**
 * Sidebar articles on a game detail page: matching guide first, then newest.
 * @param {object | null | undefined} game
 * @param {number} [limit]
 */
export function sidebarArticlesForGame(game, limit = 5) {
  const pool = allArticlesSorted()
  if (!game) return pool.slice(0, limit)

  const srcKey = (game.src || '').replace(/^\//, '')
  const guideSlug = GAME_GUIDE_ARTICLE_BY_SRC[srcKey]
  const guide = guideSlug ? pool.find((a) => a.slug === guideSlug) : null

  if (guide) {
    const rest = pool.filter((a) => a.slug !== guideSlug)
    return [guide, ...rest].slice(0, limit)
  }

  return pool.slice(0, limit)
}
