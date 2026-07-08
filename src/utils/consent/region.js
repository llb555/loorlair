import {
  CONSENT_GEO_CACHE_KEY,
  getConsentGeoUrl,
  isEeaOrUkCountry,
} from '@/config/consent.js'

/**
 * Best-effort ISO country code (used only to decide whether to show CMP).
 * Cached in sessionStorage for the tab. Disclosed in Privacy Policy.
 * @returns {Promise<string | null>}
 */
export async function detectCountryCode() {
  if (typeof sessionStorage === 'undefined') return null

  try {
    const cached = sessionStorage.getItem(CONSENT_GEO_CACHE_KEY)
    if (cached && cached.length === 2) return cached.toUpperCase()
  } catch {
    /* ignore */
  }

  const url = getConsentGeoUrl()
  if (!url) return null

  try {
    const res = await fetch(url, {
      method: 'GET',
      credentials: 'omit',
      signal: AbortSignal.timeout(4500),
      headers: { Accept: 'text/plain, application/json' },
    })
    if (!res.ok) return null

    const text = (await res.text()).trim()
    let code = text
    if (text.startsWith('{')) {
      const json = JSON.parse(text)
      code =
        json.country_code ||
        json.countryCode ||
        json.country ||
        json.loc ||
        ''
    }
    code = String(code).trim().toUpperCase()
    if (code.length !== 2) return null

    try {
      sessionStorage.setItem(CONSENT_GEO_CACHE_KEY, code)
    } catch {
      /* quota */
    }
    return code
  } catch {
    return null
  }
}

/**
 * Whether the user should see the CMP (no choice yet + EEA/UK or unknown geo).
 * @param {string | null} countryCode
 */
export function shouldShowConsentBanner(countryCode) {
  if (countryCode && !isEeaOrUkCountry(countryCode)) return false
  return true
}
