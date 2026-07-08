/**
 * Casino-style card/table games (blackjack, poker, etc.) may appear in the catalog
 * but are deprioritized on the home page and labeled as entertainment-only.
 */

const CASINO_STYLE_SRCS = new Set(['/blackjack-vegas'])

const CASINO_NAME_RE =
  /\b(blackjack|poker|roulette|baccarat|slot\s*machine|casino|texas\s*hold|hold\s*em)\b/i

const CASINO_DESC_RE =
  /\b(blackjack|roulette|poker|baccarat)\b.*\b(vegas|casino|dealer|bet|chips)\b/i

/** @param {object | null | undefined} game */
export function isCasinoStyleGame(game) {
  if (!game) return false
  const src = (game.src || '').toLowerCase()
  if (CASINO_STYLE_SRCS.has(src)) return true
  const name = game.name || ''
  if (CASINO_NAME_RE.test(name)) return true
  const blurb = `${game.description || ''} ${game.tag || ''}`
  if (CASINO_DESC_RE.test(blurb)) return true
  return false
}

/** Move casino-style titles to the end; preserve relative order within each group. */
export function deprioritizeCasinoGames(games) {
  if (!games?.length) return games || []
  const regular = []
  const casino = []
  for (const game of games) {
    if (isCasinoStyleGame(game)) casino.push(game)
    else regular.push(game)
  }
  return [...regular, ...casino]
}

/** First non–casino-style game in list, or undefined. */
export function firstNonCasinoGame(games) {
  return games?.find((g) => !isCasinoStyleGame(g))
}

export const CASINO_DISCLAIMER_HEADING = 'Entertainment only — not real money'

export const CASINO_ENTERTAINMENT_DISCLAIMER =
  'Virtual chips and scores only. This site does not offer real-money wagering, deposits, withdrawals, or cash prizes.'

export const CASINO_ENTERTAINMENT_DISCLAIMER_DETAIL =
  'Adults 18+ only. Simulated casino-style play for practice—not gambling advice. Not intended for minors.'
