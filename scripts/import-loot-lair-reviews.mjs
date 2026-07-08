#!/usr/bin/env node
/**
 * Import humanized review articles from loot-lair.com into data/articles/.
 * Run: node scripts/import-loot-lair-reviews.mjs
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.join(__dirname, '..')
const articlesDir = path.join(root, 'data/articles')

const scraped = JSON.parse(
  fs.readFileSync(path.join(articlesDir, 'loot-lair-scraped.json'), 'utf8'),
)

/** Display titles matching loot-lair.com /articles list. */
const TITLE_BY_SLUG = {
  'balatros-roguelike-card-revolution':
    "Balatro's Roguelike Card Revolution: How Poker Mechanics Reshape a Genre",
  'cadence-of-hyrules-rhythmic-revolution-when-the-legend-of-zelda-meets-rhythm-games':
    "Cadence of Hyrule's Rhythmic Revolution: When The Legend of Zelda Meets Rhythm Games",
  'content-warnings-viral-spread':
    "Content Warning's Viral Spread: How a 48-Hour Free Strategy Ignited Social Networks",
  'half-life-alyxs-vr-revolution':
    "Half-Life: Alyx's VR Revolution: Why It Redefined the Meaning of Immersion",
  'journeys-wordless-poetry-how-music-composes-a-spiritual-pilgrimage':
    "Journey's Wordless Poetry: How Music Composes a Spiritual Pilgrimage",
  'manor-lords-medieval-city-building':
    "Manor Lords' Medieval City-Building: How an Indie Developer Created a Phenomenal Simulation Game",
  'microsoft-flight-simulators-earth-replica':
    "Microsoft Flight Simulator's Earth Replica: When a Game Engine Can Contain the Entire Real World",
  'red-dead-redemption-2s-detail-obsession':
    "Red Dead Redemption 2's Detail Obsession: The Perfect Illusion of a Western World",
  'the-fallout-series-nostalgic-gold-songs-how-oldies-build-post-apocalyptic-black-humor':
    "The Fallout Series' Nostalgic Gold Songs: How Oldies Build Post-Apocalyptic Black Humor",
  'the-last-of-us-guitar-narration-how-a-wooden-guitar-conveys-warmth-in-the-post-apocalypse':
    "The Last of Us' Guitar Narration: How a Wooden Guitar Conveys Warmth in the Post-Apocalypse",
}

/** Unique Pexels covers — topic-matched, family-safe. */
const COVER_BY_SLUG = {
  'balatros-roguelike-card-revolution': {
    pexelsId: '8422088',
    credit: 'Photo: Pavel Danilyuk / Pexels',
    alt: 'Playing cards laid out on a dark table',
  },
  'cadence-of-hyrules-rhythmic-revolution-when-the-legend-of-zelda-meets-rhythm-games': {
    pexelsId: '1763075',
    credit: 'Photo: Pixabay / Pexels',
    alt: 'Musical notes and rhythm concept on sheet music',
  },
  'content-warnings-viral-spread': {
    pexelsId: '3184465',
    credit: 'Photo: fauxels / Pexels',
    alt: 'Friends gathered around a laptop laughing together',
  },
  'half-life-alyxs-vr-revolution': {
    pexelsId: '8386440',
    credit: 'Photo: cottonbro studio / Pexels',
    alt: 'Person wearing a VR headset in a dim room',
  },
  'journeys-wordless-poetry-how-music-composes-a-spiritual-pilgrimage': {
    pexelsId: '2387873',
    credit: 'Photo: Pixabay / Pexels',
    alt: 'Desert dunes at sunset with long shadows',
  },
  'manor-lords-medieval-city-building': {
    pexelsId: '2034335',
    credit: 'Photo: Pixabay / Pexels',
    alt: 'Medieval castle on a hill overlooking countryside',
  },
  'microsoft-flight-simulators-earth-replica': {
    pexelsId: '237272',
    credit: 'Photo: Pixabay / Pexels',
    alt: 'Airplane wing above clouds at sunrise',
  },
  'red-dead-redemption-2s-detail-obsession': {
    pexelsId: '358042',
    credit: 'Photo: Pixabay / Pexels',
    alt: 'Horse and rider on open prairie at sunset',
  },
  'the-fallout-series-nostalgic-gold-songs-how-oldies-build-post-apocalyptic-black-humor': {
    pexelsId: '1762851',
    credit: 'Photo: Pixabay / Pexels',
    alt: 'Vintage radio on a wooden shelf',
  },
  'the-last-of-us-guitar-narration-how-a-wooden-guitar-conveys-warmth-in-the-post-apocalypse': {
    pexelsId: '210922',
    credit: 'Photo: Pixabay / Pexels',
    alt: 'Acoustic guitar leaning against a wall in warm light',
  },
}

const SECTION_HEADINGS = [
  'Where it clicked',
  'What stayed with me',
  'The design detail',
  'After the credits',
]

function cleanText(text) {
  return text
    .replace(/_([^_]+)_/g, '$1')
    .replace(/\s+/g, ' ')
    .replace(/ — /g, '. ')
    .replace(/ – /g, '. ')
    .trim()
}

function humanizeParagraph(text) {
  let t = cleanText(text)
  t = t.replace(/I suddenly realized that/gi, 'I realized')
  t = t.replace(/The most (addictive|shocking|amazing|fascinating|wonderful|ironic|profound|heartbreaking) (design|experience|thing|scene|moment)/gi, 'What hit hardest')
  t = t.replace(/The greatest achievement of/gi, 'What lingers from')
  t = t.replace(/If you also want to experience/gi, 'If you want')
  t = t.replace(/will give you the most/gi, 'offers a')
  t = t.replace(/digital symphony made of cards/gi, 'card game that runs on math and nerve')
  t = t.replace(/sexier/gi, 'stranger')
  t = t.replace(/\bso sexy\b/gi, 'so strange')
  t = t.replace(/customs clearance/gi, 'finishing the run')
  t = t.replace(/  +/g, ' ')
  return t
}

function excerptFrom(title, paras) {
  const base = cleanText(paras[0] || title)
  const short = base.length > 155 ? `${base.slice(0, 152).trim()}…` : base
  return short.replace(/"/g, "'")
}

function buildSections(paras) {
  const cleaned = paras.map(humanizeParagraph)
  const sections = []
  const chunkSize = Math.ceil(cleaned.length / SECTION_HEADINGS.length)
  for (let i = 0; i < SECTION_HEADINGS.length; i++) {
    const chunk = cleaned.slice(i * chunkSize, (i + 1) * chunkSize)
    if (!chunk.length) continue
    sections.push({
      heading: SECTION_HEADINGS[i],
      paragraphs: chunk,
    })
  }
  sections.push({
    heading: 'Closing thought',
    paragraphs: [
      `These are editorial impressions, not a purchase guide. If the topic pulls you in, try a short session and see whether the mood matches your own.`,
      `Loot-lair Games focuses on free browser titles for quick breaks. After a long-form game like this one, a five-minute HTML5 round can be a nice palate cleanser.`,
    ],
  })
  sections.push({
    heading: 'FAQ',
    paragraphs: ['Quick notes for readers new to this kind of review.'],
    list: [
      'Spoilers? Light plot references only; no full walkthrough.',
      'Related browser picks? Browse puzzle and casual rows on loot-lair.com.',
      'More like this? Check other Reviews and Stories on our articles page.',
    ],
  })
  return sections
}

function escapeJsString(s) {
  return s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$/g, '\\$')
}

function formatSections(sections) {
  return sections
    .map((section) => {
      const paras = section.paragraphs
        .map((p) => `        \`${escapeJsString(p)}\`,`)
        .join('\n')
      let block = `    {
      heading: '${section.heading.replace(/'/g, "\\'")}',
      paragraphs: [
${paras}
      ],`
      if (section.list?.length) {
        const items = section.list
          .map((item) => `        \`${escapeJsString(item)}\`,`)
          .join('\n')
        block += `
      list: [
${items}
      ],`
      }
      block += '\n    },'
      return block
    })
    .join('\n')
}

function slugToVarName(slug) {
  return slug
    .split('-')
    .filter(Boolean)
    .map((part, i) => {
      const safe = /^\d/.test(part) ? `n${part}` : part
      if (i === 0) return safe
      return safe.charAt(0).toUpperCase() + safe.slice(1)
    })
    .join('')
}

const dates = [
  '2026-06-06',
  '2026-06-05',
  '2026-06-04',
  '2026-06-03',
  '2026-06-02',
  '2026-06-01',
  '2026-05-31',
  '2026-05-30',
  '2026-05-29',
  '2026-05-28',
]

const articles = scraped.map((raw, i) => {
  const title = TITLE_BY_SLUG[raw.slug] || raw.slug
  const paras = raw.paragraphs.map(humanizeParagraph)
  return {
    slug: raw.slug,
    title,
    excerpt: excerptFrom(title, paras),
    category: 'reviews',
    featured: i < 6,
    publishedAt: dates[i],
    updatedAt: dates[i],
    cover: COVER_BY_SLUG[raw.slug],
    sections: buildSections(raw.paragraphs),
  }
})

for (const article of articles) {
  const content = `import { ARTICLE_AUTHOR, ARTICLE_EDITORIAL_NOTE } from './shared.js'

export default {
  slug: '${article.slug}',
  title: '${article.title.replace(/'/g, "\\'")}',
  excerpt:
    '${article.excerpt.replace(/'/g, "\\'")}',
  author: ARTICLE_AUTHOR,
  publishedAt: '${article.publishedAt}',
  updatedAt: '${article.updatedAt}',
  featured: ${article.featured},
  sections: [
${formatSections(article.sections)}
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE,
}
`
  fs.writeFileSync(path.join(articlesDir, `${article.slug}.js`), content)
  console.log('Wrote', article.slug)
}

// Merge into index.js — reviews first (match live site order), then existing batch
const existingIndex = fs.readFileSync(path.join(articlesDir, 'index.js'), 'utf8')
const existingImports = [...existingIndex.matchAll(/^import (\w+) from '\.\/([^']+)\.js'/gm)]
  .filter((m) => !articles.some((a) => a.slug === m[2]))

const reviewImports = articles.map(
  (a) => `import ${slugToVarName(a.slug)} from './${a.slug}.js'`,
)
const reviewEntries = articles.map((a) => `  ${slugToVarName(a.slug)},`)
const existingEntries = existingImports.map((m) => `  ${m[1]},`)

const indexContent = `${reviewImports.join('\n')}
${existingImports.map((m) => `import ${m[1]} from './${m[2]}.js'`).join('\n')}
import { applyArticleMedia } from './media.js'
import { getArticleCategoryId } from './categories.js'

const articles = [
${reviewEntries.join('\n')}
${existingEntries.join('\n')}
]

/** @type {import('./types').Article[]} */
export default articles.filter(Boolean).map((article) => {
  const enriched = applyArticleMedia(article)
  return {
    ...enriched,
    category: getArticleCategoryId(enriched.slug),
  }
})
`
fs.writeFileSync(path.join(articlesDir, 'index.js'), indexContent)

// categories.js — merge
const existingCat = fs.readFileSync(path.join(articlesDir, 'categories.js'), 'utf8')
const existingMap = [...existingCat.matchAll(/'([^']+)': '([^']+)'/g)].filter(
  ([, slug]) => !articles.some((a) => a.slug === slug),
)
const reviewMap = articles.map((a) => `  '${a.slug}': 'reviews',`)
const categoriesContent = `/** Editorial categories for filters, related articles, and badges. */
export const ARTICLE_CATEGORIES = [
  { id: 'guides', label: 'Guides & How-To' },
  { id: 'industry', label: 'Industry & Trends' },
  { id: 'reviews', label: 'Reviews & Stories' },
]

/** @type {Record<string, string>} */
export const ARTICLE_CATEGORY_BY_SLUG = {
${reviewMap.join('\n')}
${existingMap.map((m) => `  '${m[1]}': '${m[2]}',`).join('\n')}
}

/**
 * @param {string} slug
 * @returns {string}
 */
export function getArticleCategoryId(slug) {
  return ARTICLE_CATEGORY_BY_SLUG[slug] || 'guides'
}

/**
 * @param {string} categoryId
 */
export function getArticleCategoryLabel(categoryId) {
  return ARTICLE_CATEGORIES.find((c) => c.id === categoryId)?.label || 'Articles'
}
`
fs.writeFileSync(path.join(articlesDir, 'categories.js'), categoriesContent)

// media.js — merge review covers with existing guide entries
const existingMedia = fs.readFileSync(path.join(articlesDir, 'media.js'), 'utf8')
const guideEntries = [...existingMedia.matchAll(/"([^"]+)":\s*\{\s*cover:\s*\{[\s\S]*?\},\s*\},/g)]
  .filter((m) => !articles.some((a) => a.slug === m[1]))
  .map((m) => m[0])

const reviewMedia = articles
  .map(
    (a) => `  "${a.slug}": {
    cover: {
      url: P('${a.cover.pexelsId}'),
      credit: "${a.cover.credit.replace(/"/g, '\\"')}",
      alt: "${a.cover.alt.replace(/"/g, '\\"')}",
    },
  },`,
  )
  .join('\n')

const allMediaBlocks = [reviewMedia, ...guideEntries].filter(Boolean).join('\n')

const mediaContent = `/**
 * Article images: thematic stock from Unsplash / Pexels (safe, non-violent).
 */
const U = (photoId) =>
  \`https://images.unsplash.com/photo-\${photoId}?auto=format&fit=crop&w=800&q=80\`

const P = (id) =>
  \`https://images.pexels.com/photos/\${id}/pexels-photo-\${id}.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop\`

/** @type {Record<string, { cover: { url: string, credit: string, alt?: string }, sectionImages?: Record<string, { url: string, credit: string, alt?: string }> }>} */
export const ARTICLE_MEDIA = {
${allMediaBlocks}
}

export function sectionHeadingKey(heading) {
  if (!heading) return ''
  return heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

/** Merge remote media into an article record. */
export function applyArticleMedia(article) {
  const media = ARTICLE_MEDIA[article.slug]
  if (!media) return article

  const sections = article.sections?.map((section) => {
    const key = sectionHeadingKey(section.heading)
    const img = media.sectionImages?.[key]
    if (!img) return section
    return {
      ...section,
      image: img.url,
      imageAlt: img.alt || section.heading,
      imageCredit: img.credit,
    }
  })

  return {
    ...article,
    coverImage: article.coverImage || media.cover?.url,
    coverCredit: media.cover?.credit,
    coverAlt: media.cover?.alt || article.title,
    sections: sections ?? article.sections,
  }
}
`
fs.writeFileSync(path.join(articlesDir, 'media.js'), mediaContent)

console.log(`\nImported ${articles.length} review articles (${existingImports.length} guides kept).`)
