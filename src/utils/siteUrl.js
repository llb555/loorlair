/** Canonical site origin (no trailing slash). Prefer live origin in the browser. */
export function getSiteBaseUrl() {
  if (typeof window !== 'undefined' && window.location?.origin) {
    return window.location.origin
  }
  const fromEnv = import.meta.env.VITE_SITE_URL
  if (fromEnv) return String(fromEnv).replace(/\/$/, '')
  return ''
}

/** @param {string} pathname Path starting with `/` */
export function absoluteSiteUrl(pathname) {
  const base = getSiteBaseUrl()
  const path = pathname.startsWith('/') ? pathname : `/${pathname}`
  return base ? `${base}${path}` : path
}
