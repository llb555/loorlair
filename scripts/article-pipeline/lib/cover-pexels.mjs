import {
  SAFE_COVER_QUERIES,
  sanitizeImageQuery,
  scanTextSafety,
} from './safety.mjs'
import { isPhotoIdUsed } from './used-media.mjs'

const PEXELS_API = 'https://api.pexels.com/v1/search'

function pexelsUrl(id) {
  return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop`
}

/**
 * @param {{ category: string, title?: string, usedMedia: object, query?: string }} opts
 */
export async function pickCoverPhoto(opts) {
  const apiKey = process.env.PEXELS_API_KEY
  if (!apiKey) return null

  const queries = opts.query
    ? [sanitizeImageQuery(opts.query)]
    : [...(SAFE_COVER_QUERIES[opts.category] || SAFE_COVER_QUERIES.guides)]

  for (const rawQuery of queries) {
    const query = sanitizeImageQuery(rawQuery)
    const url = new URL(PEXELS_API)
    url.searchParams.set('query', query)
    url.searchParams.set('per_page', '15')
    url.searchParams.set('orientation', 'landscape')

    const res = await fetch(url, { headers: { Authorization: apiKey } })
    if (!res.ok) continue

    const data = await res.json()
    for (const photo of data.photos || []) {
      const id = String(photo.id)
      if (isPhotoIdUsed(opts.usedMedia, id)) continue

      const alt = photo.alt || `Stock photo related to ${query}`
      const safety = scanTextSafety(alt)
      if (!safety.ok) continue

      const coverUrl = pexelsUrl(id)
      const head = await fetch(coverUrl, { method: 'HEAD' })
      if (!head.ok) continue

      return {
        url: coverUrl,
        credit: `Photo: ${photo.photographer || 'Pexels'} / Pexels`,
        alt: alt.slice(0, 160),
        pexelsId: id,
      }
    }
  }

  return null
}
