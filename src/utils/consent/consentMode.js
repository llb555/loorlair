/**
 * Google Consent Mode v2 — updates after CMP choice.
 * Defaults are set in index.html before any Google tags load.
 */

/**
 * @param {{ ads?: boolean, analytics?: boolean }} choices
 */
export function applyGtagConsentUpdate(choices) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return

  const ads = Boolean(choices.ads)
  const analytics = Boolean(choices.analytics)
  const adState = ads ? 'granted' : 'denied'
  const analyticsState = analytics ? 'granted' : 'denied'

  window.gtag('consent', 'update', {
    ad_storage: adState,
    ad_user_data: adState,
    ad_personalization: adState,
    analytics_storage: analyticsState,
  })
}

/** Re-open CMP (footer “Cookie settings”). */
export function dispatchConsentOpenSettings() {
  if (typeof window === 'undefined') return
  window.dispatchEvent(new CustomEvent('llgame:consent-open'))
}
