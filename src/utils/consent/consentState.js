export const CONSENT_UPDATED_EVENT = 'llgame:consent-updated'

export function refreshConsentState() {
  /* no-op — kept for consent flow compatibility */
}

export function notifyConsentUpdated() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(CONSENT_UPDATED_EVENT))
  }
}
