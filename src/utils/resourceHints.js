import {
  GAME_EMBED_BASE,
  carouselGames,
  heroGame,
  featuredPairGames,
  trendingGames,
} from './games.js'
import { gameIconCandidates } from './gameImages.js'

const PRECONNECT_ID = 'game-cdn-preconnect'
const DNS_PREFETCH_ID = 'game-cdn-dns-prefetch'
const PRELOAD_MARKER = 'data-llgame-icon-preload'

/** Origin of the game asset host (null when embeds are same-origin). */
export function gameCdnOrigin() {
  const base = GAME_EMBED_BASE.replace(/\/$/, '')
  if (!base) return null
  try {
    return new URL(base).origin
  } catch {
    return null
  }
}

/** Early connection to a separate game host — skipped for same-origin embeds. */
export function ensureGameCdnPreconnect() {
  if (typeof document === 'undefined') return
  const origin = gameCdnOrigin()
  if (!origin) return

  let dns = document.getElementById(DNS_PREFETCH_ID)
  if (!dns) {
    dns = document.createElement('link')
    dns.id = DNS_PREFETCH_ID
    dns.rel = 'dns-prefetch'
    document.head.appendChild(dns)
  }
  dns.href = origin

  let preconnect = document.getElementById(PRECONNECT_ID)
  if (!preconnect) {
    preconnect = document.createElement('link')
    preconnect.id = PRECONNECT_ID
    preconnect.rel = 'preconnect'
    preconnect.crossOrigin = ''
    document.head.prepend(preconnect)
  }
  preconnect.href = origin
}

export function clearGameIconPreloads() {
  if (typeof document === 'undefined') return
  document
    .querySelectorAll(`link[rel="preload"][${PRELOAD_MARKER}]`)
    .forEach((el) => el.remove())
}

/**
 * Preload above-the-fold game icons (carousel arc, hero, featured, trending).
 * @param {string[]} urls
 */
export function setGameIconPreloads(urls) {
  if (typeof document === 'undefined') return
  clearGameIconPreloads()
  const unique = [...new Set(urls.filter(Boolean))].slice(0, 6)
  unique.forEach((href, index) => {
    const link = document.createElement('link')
    link.rel = 'preload'
    link.as = 'image'
    link.href = href
    if (href.startsWith('http')) link.crossOrigin = ''
    link.setAttribute(PRELOAD_MARKER, '')
    if (index === 0) link.setAttribute('fetchpriority', 'high')
    document.head.appendChild(link)
  })
}

/**
 * Icon URLs for the games home LCP region.
 * @param {object[]} list
 * @param {{ max?: number, featuredGame?: object | null }} options
 */
export function collectHomePreloadIconUrls(list, { max = 5 } = {}) {
  const urls = []
  const seen = new Set()

  function push(game, slot) {
    if (!game || urls.length >= max) return
    const href = gameIconCandidates(game, slot)[0]
    if (href && !seen.has(href)) {
      seen.add(href)
      urls.push(href)
    }
  }

  const carousel = carouselGames(list)
  for (let i = 0; i < Math.min(3, carousel.length); i++) {
    push(carousel[i], 'carousel')
  }

  const hero = carousel[0] || heroGame(list)
  push(hero, 'icon')

  push(featuredPairGames(list)[0], 'card')

  for (const game of trendingGames(list)) {
    push(game, 'icon')
    if (urls.length >= max) break
  }

  return urls.slice(0, max)
}

export function applyHomeIconPreloads(list, options) {
  setGameIconPreloads(collectHomePreloadIconUrls(list, options))
}
