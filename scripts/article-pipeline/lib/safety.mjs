/** Family-safe editorial filters — text and image metadata. */

const TEXT_BLOCKLIST = [
  /\b(porn|xxx|nsfw|hentai|erotic|nude|naked|sexual intercourse)\b/i,
  /\b(gore|gory|dismember|torture|beheading|massacre)\b/i,
  /\b(assault rifle|machine gun|shooting range|war crime)\b/i,
]

const IMAGE_QUERY_BLOCKLIST = [
  'weapon',
  'gun',
  'rifle',
  'knife',
  'blood',
  'gore',
  'nude',
  'naked',
  'sexy',
  'bikini',
  'lingerie',
  'alcohol',
  'beer',
  'wine',
  'casino',
  'gambling',
  'cigarette',
]

export function scanTextSafety(text) {
  const hits = []
  const blob = String(text || '')
  for (const re of TEXT_BLOCKLIST) {
    const m = blob.match(re)
    if (m) hits.push(m[0])
  }
  return { ok: hits.length === 0, hits }
}

/** @param {object} article */
export function validateArticleSafety(article) {
  const parts = [
    article.title,
    article.excerpt,
    ...(article.sections || []).flatMap((s) => [
      s.heading,
      ...(s.paragraphs || []),
      ...(s.list || []),
    ]),
    article.cover?.alt,
    article.cover?.credit,
    article.cover?.url,
  ]
  const blob = parts.filter(Boolean).join('\n')
  return scanTextSafety(blob)
}

export function isSafeImageQuery(query) {
  const q = String(query || '').toLowerCase()
  return !IMAGE_QUERY_BLOCKLIST.some((w) => q.includes(w))
}

export function sanitizeImageQuery(query) {
  if (!isSafeImageQuery(query)) {
    return 'family playing casual games on laptop'
  }
  return query
}

export const SAFE_COVER_QUERIES = {
  guides: [
    'family playing puzzle game tablet couch',
    'casual mobile game colorful screen hands',
    'kids parent playing browser game laptop',
    'puzzle game tiles bright friendly',
  ],
  industry: [
    'developer desk laptop code calm office',
    'smartphone browser app minimalist',
    'wireless network home living room',
    'tablet gaming leisure bright',
  ],
  reviews: [
    'video game controller cozy evening lamp',
    'indie game art colorful screenshot style',
    'gaming headset desk warm light',
    'fantasy landscape soft illustration style',
  ],
}
