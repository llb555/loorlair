/** Google Consent Mode v2 + CMP — EEA/UK and storage. */

export const CONSENT_STORAGE_KEY = 'loot_lair_consent_v1'

/** Shown when user must choose (EEA/UK/unknown geo). */
export const CONSENT_GEO_CACHE_KEY = 'loot_lair_geo_cc'

/**
 * EEA member states + UK (GB) + CH/NO/IS/LI (often treated like EEA for ads).
 * @type {readonly string[]}
 */
export const EEA_UK_COUNTRY_CODES = [
  'AT',
  'BE',
  'BG',
  'HR',
  'CY',
  'CZ',
  'DK',
  'EE',
  'FI',
  'FR',
  'DE',
  'GR',
  'HU',
  'IE',
  'IT',
  'LV',
  'LT',
  'LU',
  'MT',
  'NL',
  'PL',
  'PT',
  'RO',
  'SK',
  'SI',
  'ES',
  'SE',
  'IS',
  'LI',
  'NO',
  'CH',
  'GB',
  'UK',
]

/** Same list for gtag region-specific defaults (ISO 3166-1 alpha-2). */
export const CONSENT_MODE_DENIED_REGIONS = EEA_UK_COUNTRY_CODES.filter((c) => c !== 'UK')

export function isEeaOrUkCountry(code) {
  if (!code || typeof code !== 'string') return false
  return EEA_UK_COUNTRY_CODES.includes(code.trim().toUpperCase())
}

/** @returns {boolean} CMP disabled when false. */
export function isConsentEnabled() {
  return import.meta.env.VITE_CONSENT_CMP_ENABLED !== 'false'
}

export function getGtagId() {
  const id = import.meta.env.VITE_GTAG_ID || ''
  return typeof id === 'string' ? id.trim() : ''
}

export function getConsentGeoUrl() {
  const url = import.meta.env.VITE_CONSENT_GEO_URL || 'https://ipapi.co/country_code/'
  return typeof url === 'string' ? url.trim() : ''
}
