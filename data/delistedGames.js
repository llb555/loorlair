/**
 * Games removed from the public catalog (trademark / unauthorized IP).
 * Raw rows remain in data/games.js for partner records; filter at export time.
 */

/** Canonical game paths (src) delisted from catalog, search, sitemap, and play URLs. */
export const DELISTED_GAME_SRCS = new Set([
  '/pkq', // Hit Pikachu
  '/demoncastle', // Warcraft Castle
  '/dldy', // Dora fishing
  '/chuck-chicken-the-magic-egg', // Chuck Chicken Magic Egg
  '/isle-of-the-lost-rush', // Isle of the Lost Rush (Disney Descendants)
  '/3dfkyx', // 3D counter-terrorism elite — graphic counter-terror shooting
])

/** Catch display names that imply third-party IP when src is not yet listed above. */
export const DELISTED_NAME_RE =
  /\b(pikachu|pok[eé]mon|warcraft|mario|zelda|minecraft|fortnite|among\s*us|angry\s*birds|dora\s+(?:the|fishing|explorer)|chuck\s+chicken|isle\s+of\s+the\s+lost|counter[\s-]?terror(?:ism)?\s+elite)\b/i

/** @param {object | null | undefined} game */
export function isDelistedGame(game) {
  if (!game) return false
  const src = (game.src || '').toLowerCase()
  if (DELISTED_GAME_SRCS.has(src)) return true
  const name = game.name || ''
  return DELISTED_NAME_RE.test(name)
}

/** @param {object[] | null | undefined} list */
export function filterDelistedGames(list) {
  if (!list?.length) return list || []
  return list.filter((g) => !isDelistedGame(g))
}
