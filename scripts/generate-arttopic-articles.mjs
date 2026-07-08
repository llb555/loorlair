/**
 * Generate 32 editorial articles from data/articles/arttopic-manifest.js
 * Run: node scripts/generate-arttopic-articles.mjs
 */
import fs from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'
import articles from '../data/articles/arttopic-manifest.js'
import { ARTICLE_EXPANSIONS } from '../data/articles/arttopic-expansions.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ARTICLES_DIR = path.join(__dirname, '../data/articles')

function escapeJs(str) {
  return String(str).replace(/\\/g, '\\\\').replace(/'/g, "\\'")
}

function formatSections(sections) {
  return sections
    .map((section) => {
      const parts = [`      heading: '${escapeJs(section.heading)}',`]
      if (section.paragraphs?.length) {
        parts.push('      paragraphs: [')
        for (const p of section.paragraphs) {
          parts.push(`        \`${p.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$/g, '\\$')}\`,`)
        }
        parts.push('      ],')
      }
      if (section.list?.length) {
        parts.push('      list: [')
        for (const item of section.list) {
          parts.push(`        \`${item.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$/g, '\\$')}\`,`)
        }
        parts.push('      ],')
      }
      return `    {\n${parts.join('\n')}\n    }`
    })
    .join(',\n')
}

function articleFileContent(article) {
  return `import { ARTICLE_AUTHOR, ARTICLE_EDITORIAL_NOTE } from './shared.js'

export default {
  slug: '${article.slug}',
  title: '${escapeJs(article.title)}',
  excerpt:
    '${escapeJs(article.excerpt)}',
  author: ARTICLE_AUTHOR,
  publishedAt: '${article.publishedAt}',
  updatedAt: '${article.updatedAt}',
  featured: ${article.featured},
  sections: [
${formatSections(article.sections)},
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE,
}
`
}

function sectionHeadingKey(heading) {
  return String(heading)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

async function writeIndex() {
  const imports = articles
    .map((a) => `import ${a.importName} from './${a.slug}.js'`)
    .join('\n')
  const list = articles.map((a) => `  ${a.importName},`).join('\n')
  const content = `${imports}
import { applyArticleMedia } from './media.js'
import { getArticleCategoryId } from './categories.js'

const articles = [
${list}
]

/** @type {import('./types').Article[]} */
export default articles.map((article) => {
  const enriched = applyArticleMedia(article)
  return {
    ...enriched,
    category: getArticleCategoryId(enriched.slug),
  }
})
`
  await fs.writeFile(path.join(ARTICLES_DIR, 'index.js'), content)
}

async function writeCategories() {
  const slugMap = articles
    .map((a) => `  '${a.slug}': '${a.category}',`)
    .join('\n')
  const content = `/** Editorial categories for filters, related articles, and badges. */
export const ARTICLE_CATEGORIES = [
  { id: 'guides', label: 'Guides & How-To' },
  { id: 'industry', label: 'Industry & Trends' },
  { id: 'reviews', label: 'Reviews & Stories' },
]

/** @type {Record<string, string>} */
export const ARTICLE_CATEGORY_BY_SLUG = {
${slugMap}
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
  await fs.writeFile(path.join(ARTICLES_DIR, 'categories.js'), content)
}

async function writeMedia(mediaMap) {
  const entries = Object.entries(mediaMap)
    .map(([slug, media]) => {
      const sectionEntries = Object.entries(media.sectionImages || {})
        .map(
          ([key, img]) =>
            `      "${key}": {\n        url: "${img.url}",\n        credit: "${escapeJs(img.credit)}",\n        alt: "${escapeJs(img.alt)}",\n      }`
        )
        .join(',\n')
      return `  "${slug}": {
    cover: {
      url: "${media.cover.url}",
      credit: "${escapeJs(media.cover.credit)}",
      alt: "${escapeJs(media.cover.alt)}",
    },
    sectionImages: {
${sectionEntries}
    },
  }`
    })
    .join(',\n')

  const content = `/**
 * Article images: thematic stock from Unsplash / Pexels (safe, non-violent).
 */
const U = (photoId) =>
  \`https://images.unsplash.com/photo-\${photoId}?auto=format&fit=crop&w=800&q=80\`

const P = (id) =>
  \`https://images.pexels.com/photos/\${id}/pexels-photo-\${id}.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop\`

/** @type {Record<string, { cover: { url: string, credit: string, alt?: string }, sectionImages?: Record<string, { url: string, credit: string, alt?: string }> }>} */
export const ARTICLE_MEDIA = {
${entries},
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
  await fs.writeFile(path.join(ARTICLES_DIR, 'media.js'), content)
}

function closingSection(article) {
  if (article.category === 'guides') {
    return {
      heading: 'Try it on Funme Games today',
      paragraphs: [
        'Open funme.games and browse the category that matches this list. Ten minutes of sampling beats reading another roundup.',
        'Detail pages include control hints and preview clips. Use them before fullscreen on a phone.',
        'If one embed stutters, close extra tabs and retry. If it still fails, switch to another title in the same row instead of abandoning browser play entirely.',
        'Bookmark two favorites plus this article. Return when you want a reset on what to play next.',
      ],
    }
  }
  return {
    heading: 'What to do with this as a player',
    paragraphs: [
      'You do not need to build games to benefit from industry context. Pick one habit to change this week: clearer cache, stricter permissions, or browser-first sampling.',
      'When a portal like Funme Games adds titles, the tech background here helps you guess load behavior and save risks before you invest an evening.',
      'Share links, not APKs, when friends ask for recommendations. Lower friction means more people actually try the game you meant to send.',
      'Revisit Articles when you change devices or browsers. Compatibility shifts slowly but steadily.',
    ],
  }
}

function mistakesSection(article) {
  const slugHint = article.title.split(':')[0]
  if (article.category === 'guides') {
    return {
      heading: 'Common mistakes',
      paragraphs: [
        `Treating ${slugHint.toLowerCase()} like a native app install is the usual error. You do not need storage prep; you need a clean tab and realistic network expectations.`,
        'Opening eight games at once and declaring browser play bad when the fourth tab stutters. Memory is finite on budget phones.',
        'Ignoring orientation hints on detail pages, then blaming controls when portrait feels cramped for a lane runner.',
        'Skipping the first ad break review with kids in the room. Know the ad rhythm before you hand the device over.',
        'Bookmark hoarding without rotation. Three saved links you actually play beat twenty you never reopen.',
      ],
    }
  }
  return {
    heading: 'Misread signals',
    paragraphs: [
      `Articles about ${slugHint.toLowerCase()} tempt you to overcorrect. One data point does not mean every native app is wasteful or every HTML5 embed is perfect.`,
      'Confusing correlation with causation when load times improve after cache warms. Measure cold and warm starts separately.',
      'Assuming your office browser equals your home phone. Test both if you care about compatibility claims.',
      'Ignoring policy and bandwidth context when reading traffic advantage pieces. Tech shape is not permission.',
      'Expecting cloud sync everywhere. Many casual embeds still save locally until studios add accounts.',
    ],
  }
}

function mergeExpansions(article) {
  const extra = ARTICLE_EXPANSIONS[article.slug]
  const sections = [...article.sections]
  const faqIndex = sections.findIndex((s) => s.heading === 'FAQ')
  const insertAt = faqIndex === -1 ? sections.length : faqIndex
  const toInsert = [...(extra || []), mistakesSection(article), closingSection(article)]
  sections.splice(insertAt, 0, ...toInsert)
  return sections
}

async function main() {
  const mediaMap = {}
  for (const article of articles) {
    const enriched = { ...article, sections: mergeExpansions(article) }
    const filePath = path.join(ARTICLES_DIR, `${article.slug}.js`)
    await fs.writeFile(filePath, articleFileContent(enriched))
    if (article.media) {
      const firstSectionKey = sectionHeadingKey(
        article.sections.find((s) => s.heading && s.heading !== 'FAQ')?.heading || ''
      )
      mediaMap[article.slug] = {
        cover: article.media.cover,
        sectionImages: {
          [firstSectionKey]: article.media.section,
        },
      }
    }
  }
  await writeIndex()
  await writeCategories()
  await writeMedia(mediaMap)
  console.log(`Generated ${articles.length} articles.`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
