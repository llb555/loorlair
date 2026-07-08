import { deprioritizeCasinoGames, isCasinoStyleGame } from './casinoGames.js'
import {
  deprioritizeSensitiveHomeGames,
  isSensitiveHomeGame,
} from './sensitiveGames.js'

export { isCasinoStyleGame, isSensitiveHomeGame }

/** @param {object | null | undefined} game */
export function isSafeForHomeMerchandising(game) {
  return !isCasinoStyleGame(game) && !isSensitiveHomeGame(game)
}

/** Casino + sensitive titles sink to the end of home lists. */
export function deprioritizeHomeGames(games) {
  return deprioritizeSensitiveHomeGames(deprioritizeCasinoGames(games))
}

/** Drop casino / sensitive titles entirely (Trending, hero, etc.). */
export function filterHomeSafeGames(games) {
  if (!games?.length) return games || []
  return games.filter((g) => isSafeForHomeMerchandising(g))
}

/** First game safe for hero / featured slots. */
export function firstSafeHomeGame(games) {
  return games?.find((g) => isSafeForHomeMerchandising(g))
}
