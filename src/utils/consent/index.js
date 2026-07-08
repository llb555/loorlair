import { isConsentEnabled } from '@/config/consent.js'
import { applyGtagConsentUpdate } from './consentMode.js'
import { detectCountryCode, shouldShowConsentBanner } from './region.js'
import { readConsent, saveConsent } from './storage.js'
import { loadGoogleTagsIfConfigured } from './googleTags.js'
import { notifyConsentUpdated, refreshConsentState } from './consentState.js'

/** @type {import('vue').Ref<boolean>} */
let bannerVisibleRef = null

/**
 * Register banner visibility ref from ConsentBanner.vue.
 * @param {import('vue').Ref<boolean>} ref
 */
export function registerConsentBannerRef(ref) {
  bannerVisibleRef = ref
}

function setBannerVisible(visible) {
  if (bannerVisibleRef) bannerVisibleRef.value = visible
}

/**
 * @param {{ ads: boolean, analytics: boolean, source?: 'banner'|'settings'|'non-eea' }} choices
 */
export function applyConsentChoices(choices) {
  const record = {
    necessary: true,
    ads: Boolean(choices.ads),
    analytics: Boolean(choices.analytics),
    updatedAt: Date.now(),
    source: choices.source || 'banner',
  }
  saveConsent(record)
  applyGtagConsentUpdate(record)
  setBannerVisible(false)
  loadGoogleTagsIfConfigured()
  notifyConsentUpdated()
}

/** Accept all optional cookies (ads + analytics). */
export function acceptAllConsent() {
  applyConsentChoices({ ads: true, analytics: true, source: 'banner' })
}

/** Reject ads/analytics; necessary cookies only. */
export function rejectOptionalConsent() {
  applyConsentChoices({ ads: false, analytics: false, source: 'banner' })
}

/** Open CMP again (footer link). */
export function openConsentSettings() {
  setBannerVisible(true)
}

/**
 * Run once at app startup: restore choice, auto-grant outside EEA, or show CMP.
 */
export async function initConsent() {
  refreshConsentState()

  if (typeof window === 'undefined' || !isConsentEnabled()) {
    loadGoogleTagsIfConfigured()
    notifyConsentUpdated()
    return
  }

  const stored = readConsent()
  if (stored?.ads) {
    loadGoogleTagsIfConfigured()
  }
  if (stored) {
    applyGtagConsentUpdate(stored)
    setBannerVisible(false)
    notifyConsentUpdated()
    return
  }

  const country = await detectCountryCode()
  if (!shouldShowConsentBanner(country)) {
    applyConsentChoices({
      ads: true,
      analytics: true,
      source: 'non-eea',
    })
    return
  }

  refreshConsentState()
  setBannerVisible(true)
}

export { readConsent, clearConsent } from './storage.js'
export { dispatchConsentOpenSettings } from './consentMode.js'
