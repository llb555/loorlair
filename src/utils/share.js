import { absoluteSiteUrl } from '@/utils/siteUrl.js'
/** @param {string} path Game `src` without leading slash */
function encodeGamePath(path) {
  return encodeURIComponent(path.replace(/^\//, ''))
}

/** Shareable game link — opens preview on home when opened. */
export function gameShareUrl(game) {
  const path = game.src.replace(/^\//, '')
  const params = new URLSearchParams({ preview: path })
  return absoluteSiteUrl(`/games?${params.toString()}`)
}

/** SEO detail page URL (sitemap / canonical). */
export function gameDetailShareUrl(game) {
  const path = encodeGamePath(game.src)
  return absoluteSiteUrl(`/games/play/${path}`)
}

/** @param {object} game */
export function gameSharePayload(game) {
  return { url: gameShareUrl(game) }
}

/** @param {object} article */
export function articleShareUrl(article) {
  const path = `/articles/${encodeURIComponent(article.slug)}`
  return absoluteSiteUrl(path)
}

/** @param {object} article */
export function articleSharePayload(article) {
  return { url: articleShareUrl(article) }
}

export function canNativeShare() {
  return typeof navigator !== 'undefined' && typeof navigator.share === 'function'
}

/** @param {string} text */
export async function copyText(text) {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text)
    return true
  }
  if (typeof document === 'undefined') return false
  const el = document.createElement('textarea')
  el.value = text
  el.setAttribute('readonly', '')
  el.style.position = 'fixed'
  el.style.left = '-9999px'
  document.body.appendChild(el)
  el.select()
  let ok = false
  try {
    ok = document.execCommand('copy')
  } finally {
    document.body.removeChild(el)
  }
  return ok
}

/**
 * Share or copy a URL only (no title/text — recipients get the link directly).
 * @param {string} url
 * @returns {'shared' | 'copied' | 'cancelled' | 'failed'}
 */
export async function shareLink(url) {
  if (!url) return 'failed'
  if (canNativeShare()) {
    try {
      await navigator.share({ url })
      return 'shared'
    } catch (err) {
      if (err?.name === 'AbortError') return 'cancelled'
    }
  }
  const ok = await copyText(url)
  return ok ? 'copied' : 'failed'
}

/** @deprecated Use shareLink(url) */
export async function shareNative(payload) {
  return shareLink(payload?.url)
}
