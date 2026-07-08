/** Default iframe load timeout (ms). Override with VITE_GAME_LOAD_TIMEOUT_MS */
export const GAME_LOAD_TIMEOUT_MS = Number(
  import.meta.env.VITE_GAME_LOAD_TIMEOUT_MS || 30000
)

/** After this many ms, show “still loading” hint while waiting */
export const GAME_LOAD_SLOW_HINT_MS = Number(
  import.meta.env.VITE_GAME_LOAD_SLOW_HINT_MS || 12000
)

/**
 * Log embed failures in dev for CDN/path debugging.
 * @param {{ title?: string, url: string, reason: string }} details
 */
export function logGameEmbedFailure({ title, url, reason }) {
  if (!import.meta.env.DEV) return
  const label = title ? `"${title}"` : 'game'
  console.warn(
    `[Game embed] Failed to load ${label}\n` +
      `  Reason: ${reason}\n` +
      `  URL: ${url}\n` +
      `  Tip: open the URL in a new tab to verify the game exists on the CDN.`
  )
}
