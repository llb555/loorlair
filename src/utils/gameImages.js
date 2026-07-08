import { GAME_EMBED_BASE } from './games.js'

/** Same-origin path (served from public/ — faster than cross-origin CDN). */
export function gameIconPath(rel) {
  if (!rel) return ''
  return rel.startsWith('/') ? rel : `/${rel}`
}

/** Asset URL on embed host (same-origin when GAME_EMBED_BASE is empty). */
export function gameCdnUrl(rel) {
  if (!rel) return ''
  const path = rel.startsWith('/') ? rel : `/${rel}`
  const base = GAME_EMBED_BASE.replace(/\/$/, '')
  return base ? `${base}${path}` : path
}

/**
 * Icon URL for delivery in srcset / backdrop layers.
 * Production deploy strips same-origin icons (see pack-deploy.mjs); CDN always has them.
 */
function iconDeliveryUrl(rel) {
  return gameCdnUrl(rel) || gameIconPath(rel)
}

/** @deprecated Use gameCdnUrl for embed assets; gameIconPath for icons. */
export function gameAssetUrl(rel) {
  return gameCdnUrl(rel)
}

/** Gameplay preview clip (loop, muted) — every game has `video` in data */
export function gameVideoSrc(game) {
  if (!game?.video) return ''
  return gameCdnUrl(game.video)
}

/** Nominal edge length (px) for each icon asset key */
const ICON_FIELD_PX = {
  icon_85: 85,
  icon_193: 193,
  icon_v_230: 230,
  icon_520: 520,
  icon: 512,
}

const ICON_FIELD_ORDER = ['icon_85', 'icon_193', 'icon_v_230', 'icon', 'icon_520']

/**
 * Typical CSS display width per slot — used with DPR to pick a sharp source.
 * @type {Record<string, number>}
 */
export const SLOT_DISPLAY_CSS_PX = {
  thumb: 56,
  /** Home / category grid cards — 260×140px tiles */
  category: 260,
  icon: 88,
  hero: 120,
  card: 260,
  featured: 360,
  carousel: 400,
  full: 480,
}

/** Never fetch above this for a slot (keeps list/grid loads small). */
const SLOT_MAX_ICON_PX = {
  thumb: 193,
  icon: 230,
  category: 520,
  card: 520,
  hero: 520,
  featured: 520,
  carousel: 520,
  full: 520,
}

export function getDevicePixelRatio() {
  if (typeof window === 'undefined') return 2
  return Math.min(Math.max(window.devicePixelRatio || 1, 1), 3)
}

/**
 * @param {object} game
 * @returns {{ key: string, rel: string, px: number }[]}
 */
export function listGameIconAssets(game) {
  if (!game) return []
  const seen = new Set()
  const items = []
  for (const key of ICON_FIELD_ORDER) {
    const rel = game[key]
    if (!rel || seen.has(rel)) continue
    seen.add(rel)
    items.push({ key, rel, px: ICON_FIELD_PX[key] ?? 256 })
  }
  return items.sort((a, b) => a.px - b.px)
}

/**
 * Pick icon asset whose nominal size covers display × scale × DPR (avoids upscaling blur).
 * @param {object} game
 * @param {number} displayCssPx
 * @param {string} [slot]
 * @param {number} [scale] CSS transform scale applied to the foreground (promo backdrop)
 */
export function pickGameIconAsset(game, displayCssPx, slot, scale = 1) {
  const items = listGameIconAssets(game)
  if (!items.length) return null
  const cap = SLOT_MAX_ICON_PX[slot] ?? 520
  const safeScale = Math.max(scale, 1)
  const need = Math.min(Math.round(displayCssPx * safeScale * getDevicePixelRatio()), cap)
  return items.find((i) => i.px >= need) ?? items[items.length - 1]
}

function pushIconUrls(urls, item) {
  const local = gameIconPath(item.rel)
  const cdn = gameCdnUrl(item.rel)
  if (local && !urls.includes(local)) urls.push(local)
  if (cdn && cdn !== local && !urls.includes(cdn)) urls.push(cdn)
}

/**
 * Ordered URLs — same-origin first, CDN fallback, best size first.
 * @param {object} game
 * @param {keyof SLOT_DISPLAY_CSS_PX | string} slot
 * @param {number} [displayCssPx] override slot default width
 * @param {number} [scale] foreground CSS scale (promo backdrop)
 */
export function gameIconCandidates(game, slot = 'card', displayCssPx, scale = 1) {
  const items = listGameIconAssets(game)
  if (!items.length) return []

  const cssPx = displayCssPx ?? SLOT_DISPLAY_CSS_PX[slot] ?? SLOT_DISPLAY_CSS_PX.card
  const chosen = pickGameIconAsset(game, cssPx, slot, scale)
  if (!chosen) {
    return items.flatMap((i) => {
      const local = gameIconPath(i.rel)
      const cdn = gameCdnUrl(i.rel)
      return cdn && cdn !== local ? [local, cdn] : [local]
    }).filter(Boolean)
  }

  const urls = []

  pushIconUrls(urls, chosen)
  for (const item of [...items].reverse()) {
    if (item.rel !== chosen.rel) pushIconUrls(urls, item)
  }
  for (const item of items) {
    if (item.px < chosen.px) pushIconUrls(urls, item)
  }

  return urls
}

/**
 * @param {object} game
 * @param {keyof SLOT_DISPLAY_CSS_PX | string} slot
 * @param {number} [displayCssPx]
 * @param {number} [scale]
 */
export function gameIconSrc(game, slot = 'card', displayCssPx, scale = 1) {
  const list = gameIconCandidates(game, slot, displayCssPx, scale)
  return list[0] || ''
}

/** `srcset` for responsive sharp icons when multiple sizes exist */
export function gameIconSrcset(game, slot = 'card', displayCssPx, scale = 1) {
  const items = listGameIconAssets(game)
  if (items.length < 2) return ''
  const cssPx = displayCssPx ?? SLOT_DISPLAY_CSS_PX[slot] ?? SLOT_DISPLAY_CSS_PX.card
  const cap = SLOT_MAX_ICON_PX[slot] ?? 520
  const need = Math.min(Math.round(cssPx * Math.max(scale, 1) * getDevicePixelRatio()), cap)
  const filtered = items.filter((i) => i.px <= cap && i.px >= Math.min(need, cap))
  const list = filtered.length ? filtered : items.filter((i) => i.px <= cap)
  const finalList = list.length ? list : items
  return finalList.map((i) => `${iconDeliveryUrl(i.rel)} ${i.px}w`).join(', ')
}

/** `sizes` hint aligned with slot layout — must match rendered CSS width × scale */
export function gameIconSizes(slot = 'card', displayCssPx, scale = 1) {
  const safeScale = Math.max(scale, 1)
  if (displayCssPx) return `${Math.ceil(displayCssPx * safeScale)}px`
  switch (slot) {
    case 'thumb':
      return '56px'
    case 'category':
      return '(max-width: 768px) 33vw, 260px'
    case 'icon':
      return '(max-width: 430px) 72px, 104px'
    case 'carousel':
    case 'featured':
      return '(max-width: 768px) 92vw, 420px'
    case 'hero':
      return '(max-width: 640px) 100vw, 200px'
    case 'full':
      return '100vw'
    default:
      return '(max-width: 768px) 50vw, 260px'
  }
}

/** Blurred hero background — small asset is enough for cover + blur */
export function gameHeroBgSrc(game) {
  if (!game) return ''
  const rel = game.icon_85 || game.icon_193 || game.icon_520 || game.icon
  return iconDeliveryUrl(rel)
}

/** Smallest icon for promo backdrop layer (avoids loading full-size twice). */
export function gameIconBackdropSrc(game) {
  if (!game) return ''
  const items = listGameIconAssets(game)
  const small = items.find((i) => i.px <= 193) ?? items[0]
  return small ? iconDeliveryUrl(small.rel) : ''
}
