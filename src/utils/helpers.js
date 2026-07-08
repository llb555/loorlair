export function slugify(text) {
  return String(text)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

/** 0–5 star value from 0–10 rating string */
export function ratingToStarValue(rating) {
  const n = parseFloat(rating)
  if (Number.isNaN(n)) return 0
  return Math.min(5, Math.max(0, n / 2))
}

export function ratingToStars(rating) {
  return Math.round(ratingToStarValue(rating))
}

export function parsePositions(position = '') {
  return position
    .split(',')
    .map((p) => p.trim())
    .filter(Boolean)
}

export function getGameTags(game) {
  const fromTag = (game.tag || '').split(',').map((t) => t.trim()).filter(Boolean)
  if (fromTag.length) return fromTag
  return game.type ? [game.type] : []
}
