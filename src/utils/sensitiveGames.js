/**
 * Titles we keep in the catalog but deprioritize on the home page for
 * family-first merchandising (trademark-like names, gambling, graphic violence).
 */

const SENSITIVE_HOME_SRCS = new Set([
  '/pkq',
  '/dldy',
  '/demoncastle',
  '/chuck-chicken-the-magic-egg',
  '/isle-of-the-lost-rush',
  '/fangyuzjz',
  '/ninjas',
  '/ssrz',
  '/3dboxing',
  '/blackjack-vegas',
  '/street-fight',
  '/ranger-vs-zombies',
  '/great-air-battles',
  '/tank-defender',
  '/a-dumb-family-die',
])

const TRADEMARK_NAME_RE =
  /\b(pikachu|pok[eé]mon|warcraft|mario|zelda|minecraft|fortnite|among\s*us|angry\s*birds)\b/i

const VIOLENCE_NAME_RE =
  /\b(street\s+fight|ranger\s+vs\s+zombies|great\s+air\s+battles|tank\s+defender|dumb\s+family\s+die|counter[\s-]?terror|terrorism|shoot(?:er|ing)?\s*massacre|massacre|snuff|grenades?\b|vs\s+zombies)\b/i

const GAMBLING_NAME_RE =
  /\b(blackjack|roulette|slot\s*machine|vegas\s*casino)\b/i

/** @param {object | null | undefined} game */
export function isSensitiveHomeGame(game) {
  if (!game) return false
  const src = (game.src || '').toLowerCase()
  if (SENSITIVE_HOME_SRCS.has(src)) return true
  const name = game.name || ''
  if (TRADEMARK_NAME_RE.test(name)) return true
  if (VIOLENCE_NAME_RE.test(name)) return true
  if (GAMBLING_NAME_RE.test(name)) return true
  const blurb = `${game.description || ''} ${game.desc || ''} ${game.tag || ''}`
  if (TRADEMARK_NAME_RE.test(blurb)) return true
  if (VIOLENCE_NAME_RE.test(blurb)) return true
  return false
}

/** Move sensitive titles to the end; preserve order within each group. */
export function deprioritizeSensitiveHomeGames(games) {
  if (!games?.length) return games || []
  const regular = []
  const sensitive = []
  for (const game of games) {
    if (isSensitiveHomeGame(game)) sensitive.push(game)
    else regular.push(game)
  }
  return [...regular, ...sensitive]
}

/** @param {object | null | undefined} game */
export function isSafeForHomeMerchandising(game) {
  return !isSensitiveHomeGame(game)
}
