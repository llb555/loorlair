import rawGamesData from '../../data/games.js'
import { filterDelistedGames, isDelistedGame } from '../../data/delistedGames.js'
import { GAME_EMBED_DEFAULT, GAME_EMBED_CDN } from '@/config/site.js'
import { isTemplateGameDesc } from './gameContent.js'
import { parsePositions } from './helpers.js'
import { isCasinoStyleGame, CASINO_ENTERTAINMENT_DISCLAIMER } from './casinoGames.js'
import {
  deprioritizeHomeGames,
  filterHomeSafeGames,
  firstSafeHomeGame,
  isSafeForHomeMerchandising,
} from './homeMerchandising.js'

export {
  isCasinoStyleGame,
  CASINO_DISCLAIMER_HEADING,
  CASINO_ENTERTAINMENT_DISCLAIMER,
  CASINO_ENTERTAINMENT_DISCLAIMER_DETAIL,
} from './casinoGames.js'
export { isSensitiveHomeGame, isSafeForHomeMerchandising } from './homeMerchandising.js'
export { isDelistedGame, filterDelistedGames } from '../../data/delistedGames.js'

/** Stable key for one playable title (path preferred over display name). */
export function gameCatalogKey(game) {
  if (!game) return ''
  return (game.src || '').toLowerCase() || (game.name || '').toLowerCase()
}

/** Drop duplicate catalog rows that share the same game path (src). */
export function dedupeGamesBySrc(list) {
  const seen = new Set()
  return list.filter((game) => {
    const key = gameCatalogKey(game)
    if (!key || seen.has(key)) return false
    seen.add(key)
    return true
  })
}

/** One row per src within a list (defensive for category/search results). */
export function dedupeGameListBySrc(list) {
  return dedupeGamesBySrc(list)
}

function sanitizeGameContent(game) {
  if (!game) return game
  const desc =
    typeof game.desc === 'string' && !isTemplateGameDesc(game.desc) ? game.desc : ''
  return desc === game.desc ? game : { ...game, desc }
}

export const gamesData = filterDelistedGames(dedupeGamesBySrc(rawGamesData)).map(sanitizeGameContent)

/** Category nav config — canonical list in data/gameCategories.js */
import {
  GAME_CATEGORIES,
  HOME_CATEGORY_ORDER,
  NAV_CATEGORIES,
  MENU_CATEGORIES,
  sideMenuCategories,
  categoryPath,
  categoryById,
  categoryLabel,
} from '../../data/gameCategories.js'

export {
  GAME_CATEGORIES,
  HOME_CATEGORY_ORDER,
  NAV_CATEGORIES,
  MENU_CATEGORIES,
  sideMenuCategories,
  categoryPath,
  categoryById,
  categoryLabel,
}

export const GAME_EMBED_BASE =
  import.meta.env.VITE_GAME_EMBED_BASE ||
  (import.meta.env.DEV ? GAME_EMBED_CDN : GAME_EMBED_DEFAULT)

export function findGameByName(name) {
  return gamesData.find((g) => g.name.toLowerCase() === name.toLowerCase())
}

export function findGameByPath(pathParam) {
  if (!pathParam) return null
  const slug = decodeURIComponent(pathParam).replace(/^\/+/, '')
  const src = `/${slug}`
  return gamesData.find((g) => g.src === src || g.src === `/${slug}`)
}

/** In-app entry: opens preview on games home (see App.vue preview query handler). */
export function gamePlayRoute(game) {
  const path = game.src.replace(/^\//, '')
  return { name: 'games-home', query: { preview: path } }
}

/** Full game detail page (SEO / sitemap URLs). */
export function gameDetailRoute(game) {
  const path = game.src.replace(/^\//, '')
  return { name: 'game-play', params: { path } }
}

export function getGameEmbedUrl(src) {
  const path = src.startsWith('/') ? src : `/${src}`
  const base = GAME_EMBED_BASE.replace(/\/$/, '')
  const embedPath = `${path}/index.html`
  return base ? `${base}${embedPath}` : embedPath
}

export function recommendedGames(current, list = gamesData, limit = 5) {
  if (!current) return []
  const others = list.filter((g) => g.name !== current.name)
  const sameType = others.filter((g) => g.type === current.type)
  const merged = [...sameType]
  for (const g of others) {
    if (!merged.includes(g)) merged.push(g)
  }
  return merged.slice(0, limit)
}

export function relatedGames(current, list = gamesData, limit = 9) {
  if (!current) return []
  const others = list.filter((g) => g.name !== current.name)
  const sameType = others.filter((g) => g.type === current.type)
  const pool = sameType.length >= limit ? sameType : others
  return pool.slice(0, limit)
}

export function filterGames(list, query) {
  const q = query.trim().toLowerCase()
  if (!q) return dedupeGameListBySrc(list)
  return dedupeGameListBySrc(
    list.filter(
      (g) =>
        g.name.toLowerCase().includes(q) ||
        (g.tag || '').toLowerCase().includes(q) ||
        (g.type || '').toLowerCase().includes(q)
    )
  )
}

function parseGameTags(tag) {
  if (!tag) return []
  return tag
    .split(',')
    .map((t) => t.trim().toLowerCase())
    .filter(Boolean)
}

/** Match primary type or any comma-separated tag (same rules for all categories). */
export function gameMatchesCategory(game, category) {
  if (!game || !category) return false
  const cat = category.toLowerCase()
  if (game.type?.toLowerCase() === cat) return true
  return parseGameTags(game.tag).includes(cat)
}

export function gamesForCategory(type, list = gamesData) {
  if (!type || type.toLowerCase() === 'all') return dedupeGameListBySrc(list)
  const cat = type.toLowerCase()
  return dedupeGameListBySrc(list.filter((g) => gameMatchesCategory(g, cat)))
}

export function carouselGames(list = gamesData) {
  const banner = list.filter((g) => parsePositions(g.position).includes('banner'))
  const top = list.filter((g) => parsePositions(g.position).includes('top'))
  const merged = [...banner, ...top.filter((g) => !banner.includes(g))]
  const pool = merged.length >= 5 ? merged : list
  return filterHomeSafeGames(pool).slice(0, 15)
}

export function heroGame(list = gamesData) {
  const farm = findGameByName('Farm Lnvaders')
  if (farm && isSafeForHomeMerchandising(farm)) return farm
  return (
    list.find(
      (g) =>
        parsePositions(g.position).includes('top') && isSafeForHomeMerchandising(g)
    ) ||
    firstSafeHomeGame(list) ||
    list[0]
  )
}

export function hotFeaturedGames(list = gamesData) {
  const hot = list.filter((g) => g.label === 'HOT' && isSafeForHomeMerchandising(g))
  const curated = [
    findGameByName('food lover Big battle'),
    findGameByName('Golf Garden'),
  ].filter((g) => g && isSafeForHomeMerchandising(g))
  const merged = [...hot, ...curated.filter((g) => !hot.includes(g))]
  return deprioritizeHomeGames(merged).slice(0, 2)
}

export function trendingGames(list = gamesData) {
  const crazy = list.filter(
    (g) => parsePositions(g.position).includes('crazy') && isSafeForHomeMerchandising(g)
  )
  const curated = [
    findGameByName('food lover Big battle'),
    findGameByName('Golf Garden'),
    findGameByName('The big challenge of skiing'),
  ].filter((g) => g && isSafeForHomeMerchandising(g))
  const merged = [...curated, ...crazy.filter((g) => !curated.includes(g))]
  return merged.slice(0, 12)
}

export function chunkGames(games, size) {
  const pages = []
  for (let i = 0; i < games.length; i += size) {
    pages.push(games.slice(i, i + size))
  }
  return pages.length ? pages : [[]]
}

export function featuredPairGames(list = gamesData) {
  const pair = [
    findGameByName('food lover Big battle'),
    findGameByName('Golf Garden'),
  ].filter(Boolean)
  const safePair = pair.filter((g) => isSafeForHomeMerchandising(g))
  if (safePair.length >= 2) return safePair.slice(0, 2)
  return list
    .filter(
      (g) =>
        parsePositions(g.position).includes('featured') && isSafeForHomeMerchandising(g)
    )
    .slice(0, 2)
}

export function latestHotGames(list = gamesData) {
  return hotFeaturedGames(list)
}

/** Latest Games 底行 10 个小图标（排除上方 HOT 双卡） */
export function latestIconGames(list = gamesData) {
  const exclude = new Set(latestHotGames(list).map((g) => g.name))
  const crazy = list.filter(
    (g) =>
      parsePositions(g.position).includes('crazy') &&
      !exclude.has(g.name) &&
      isSafeForHomeMerchandising(g)
  )
  if (crazy.length >= 10) return crazy.slice(0, 10)
  const merged = [...crazy]
  for (const g of list) {
    if (merged.length >= 10) break
    if (
      !exclude.has(g.name) &&
      !merged.includes(g) &&
      isSafeForHomeMerchandising(g)
    ) {
      merged.push(g)
    }
  }
  return merged.slice(0, 10)
}

/**
 * Home page category previews.
 * With `homePreview`, games may appear in multiple sections when they match several categories.
 * Otherwise each game is assigned to at most one section (first match in HOME_CATEGORY_ORDER).
 */
export function categorySections(
  list = gamesData,
  { perSection = 8, homePreview = false } = {},
) {
  const shown = homePreview ? null : new Set()

  return HOME_CATEGORY_ORDER.map((type) => {
    let pool = gamesForCategory(type, list)
    if (homePreview) {
      pool = pool.filter((g) => isSafeForHomeMerchandising(g))
    } else {
      pool = deprioritizeHomeGames(pool)
    }

    const cat = type.toLowerCase()
    pool = [...pool].sort((a, b) => {
      const rank = (g) => (g.type?.toLowerCase() === cat ? 0 : 1)
      return rank(a) - rank(b)
    })

    const games = pool
      .filter((g) => {
        if (!shown) return true
        const key = gameCatalogKey(g)
        if (!key || shown.has(key)) return false
        shown.add(key)
        return true
      })
      .slice(0, perSection)

    return { type, games }
  }).filter((s) => s.games.length > 0)
}
