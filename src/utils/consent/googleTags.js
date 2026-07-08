import { getGtagId } from '@/config/consent.js'

let gtagScriptLoaded = false

function appendScript(src, attrs = {}) {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${src}"]`)
    if (existing) {
      if (existing.dataset.loaded === '1') {
        resolve(existing)
        return
      }
      existing.addEventListener('load', () => resolve(existing), { once: true })
      existing.addEventListener('error', () => reject(new Error('script error')), {
        once: true,
      })
      return
    }

    const el = document.createElement('script')
    el.async = true
    el.src = src
    Object.entries(attrs).forEach(([k, v]) => {
      if (v != null) el.setAttribute(k, v)
    })
    el.addEventListener(
      'load',
      () => {
        el.dataset.loaded = '1'
        resolve(el)
      },
      { once: true }
    )
    el.addEventListener('error', () => reject(new Error(`Failed to load ${src}`)), {
      once: true,
    })
    document.head.appendChild(el)
  })
}

/** Load gtag.js + config (Consent Mode defaults already set in index.html). */
export function ensureGtag() {
  const id = getGtagId()
  if (!id || gtagScriptLoaded) return Promise.resolve()
  gtagScriptLoaded = true

  return appendScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`).then(
    () => {
      window.gtag('js', new Date())
      window.gtag('config', id, { anonymize_ip: true })
    }
  )
}

/** Load configured Google tags once (non-blocking). */
export function loadGoogleTagsIfConfigured() {
  if (typeof window === 'undefined') return
  if (getGtagId()) void ensureGtag()
}
