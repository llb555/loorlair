import { CONSENT_STORAGE_KEY } from '@/config/consent.js'

/**
 * @typedef {Object} ConsentRecord
 * @property {boolean} necessary
 * @property {boolean} ads
 * @property {boolean} analytics
 * @property {number} updatedAt
 * @property {'banner'|'settings'|'non-eea'} [source]
 */

/**
 * @returns {ConsentRecord | null}
 */
export function readConsent() {
  if (typeof localStorage === 'undefined') return null
  try {
    const raw = localStorage.getItem(CONSENT_STORAGE_KEY)
    if (!raw) return null
    const data = JSON.parse(raw)
    if (!data || typeof data !== 'object') return null
    return {
      necessary: true,
      ads: Boolean(data.ads),
      analytics: Boolean(data.analytics),
      updatedAt: Number(data.updatedAt) || Date.now(),
      source: data.source,
    }
  } catch {
    return null
  }
}

/** @param {ConsentRecord} record */
export function saveConsent(record) {
  if (typeof localStorage === 'undefined') return
  localStorage.setItem(
    CONSENT_STORAGE_KEY,
    JSON.stringify({
      necessary: true,
      ads: Boolean(record.ads),
      analytics: Boolean(record.analytics),
      updatedAt: record.updatedAt || Date.now(),
      source: record.source || 'banner',
    })
  )
}

export function clearConsent() {
  if (typeof localStorage === 'undefined') return
  localStorage.removeItem(CONSENT_STORAGE_KEY)
}
