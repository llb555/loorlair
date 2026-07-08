/**
 * Routes to pre-render as static HTML (SEO crawlers).
 */
import gamesData from '../data/games.js'
import { filterDelistedGames } from '../data/delistedGames.js'
import articlesData from '../data/articles.js'
import { GAME_CATEGORIES } from '../data/gameCategories.js'

export function gamePlayPath(src) {
  const slug = (src || '').replace(/^\//, '')
  return `/games/play/${encodeURIComponent(slug)}`
}

/** @returns {string[]} */
export function collectPrerenderPaths() {
  const paths = [
    '/games',
    '/about',
    '/privacy',
    '/terms',
    '/articles',
  ]

  for (const cat of GAME_CATEGORIES) {
    if (!cat?.id) continue
    paths.push(`/games/category/${encodeURIComponent(cat.id)}`)
  }

  for (const article of articlesData) {
    if (!article?.slug) continue
    paths.push(`/articles/${encodeURIComponent(article.slug)}`)
  }

  for (const game of filterDelistedGames(gamesData)) {
    if (!game?.src) continue
    paths.push(gamePlayPath(game.src))
  }

  return paths
}
