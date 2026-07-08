import { findGameByPath } from './games.js'
import {
  findArticleBySlug,
  articleCoverUrl,
  articleCategoryLabel,
} from './articles.js'
import { articleReadingMinutes } from './articleContent.js'
import { LEGAL_PAGES } from '@/content/legalPages.js'
import { getSiteBaseUrl } from './siteUrl.js'
import { SITE_NAME, SITE_DEFAULT_TITLE, SITE_LOGO_OG } from '@/config/site.js'
import { gameAssetUrl } from './gameImages.js'
import { retainedGameEditorialFor } from '../../data/retainedGameEditorial.js'

const DEFAULT_TITLE = SITE_DEFAULT_TITLE
const DEFAULT_DESCRIPTION =
  'Play free browser games. Action, puzzle, casual games and more — no download required.'
const DEFAULT_OG_IMAGE = SITE_LOGO_OG

function upsertMeta(attr, key, content) {
  if (!content) return
  let el = document.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertLink(rel, href) {
  if (!href) return
  let el = document.querySelector(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

/**
 * @param {{ title?: string, description?: string, image?: string, path?: string, noindex?: boolean }} meta
 */
export function applySeo(meta = {}) {
  const baseUrl = getSiteBaseUrl()
  const title = meta.title || DEFAULT_TITLE
  const description = meta.description || DEFAULT_DESCRIPTION
  const image = meta.image?.startsWith('http')
    ? meta.image
    : baseUrl
      ? `${baseUrl}${meta.image || DEFAULT_OG_IMAGE}`
      : meta.image || DEFAULT_OG_IMAGE
  const path = meta.path ?? (typeof window !== 'undefined' ? window.location.pathname : '/')
  const url = baseUrl ? `${baseUrl}${path}` : path

  document.title = title
  upsertMeta('name', 'description', description)
  upsertMeta('property', 'og:title', title)
  upsertMeta('property', 'og:description', description)
  upsertMeta('property', 'og:image', image)
  upsertMeta('property', 'og:url', url)
  upsertMeta('property', 'og:type', meta.ogType || 'website')
  upsertMeta('property', 'og:site_name', SITE_NAME)
  upsertMeta('name', 'twitter:card', 'summary_large_image')
  upsertMeta('name', 'twitter:title', title)
  upsertMeta('name', 'twitter:description', description)
  upsertMeta('name', 'twitter:image', image)
  upsertLink('canonical', url)

  if (meta.noindex) {
    upsertMeta('name', 'robots', 'noindex, nofollow')
  } else {
    const robots = document.querySelector('meta[name="robots"]')
    if (robots) robots.remove()
  }

  document.querySelectorAll('script[data-llgame-jsonld]').forEach((el) => el.remove())
  const jsonLdNodes = meta.jsonLd ? (Array.isArray(meta.jsonLd) ? meta.jsonLd : [meta.jsonLd]) : []
  for (const node of jsonLdNodes) {
    if (!node) continue
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.setAttribute('data-llgame-jsonld', '1')
    script.textContent = JSON.stringify(node)
    document.head.appendChild(script)
  }
}

function categoryLabel(slug) {
  if (!slug) return 'Games'
  if (slug === 'driving') return 'Driving'
  return slug.charAt(0).toUpperCase() + slug.slice(1).toLowerCase()
}

export function seoForRoute(route) {
  const path = route.path
  const q = route.query.q

  switch (route.name) {
    case 'games-home':
      return {
        title: SITE_NAME,
        description: DEFAULT_DESCRIPTION,
        path,
      }
    case 'games-category': {
      const label = categoryLabel(route.params.type)
      return {
        title: `${label} Games — ${SITE_NAME}`,
        description: `Browse free ${label.toLowerCase()} games. Play instantly in your browser.`,
        path,
      }
    }
    case 'games-search':
      return {
        title: q
          ? `Search: ${q} — ${SITE_NAME}`
          : `Search Games — ${SITE_NAME}`,
        description: q
          ? `Search results for "${q}" on ${SITE_NAME}.`
          : 'Search our free HTML5 game library.',
        path: q ? `${path}?q=${encodeURIComponent(q)}` : path,
        noindex: Boolean(q),
      }
    case 'game-play': {
      const game = findGameByPath(route.params.path)
      if (!game) {
        return {
          title: `Game Not Found — ${SITE_NAME}`,
          description: 'The requested game could not be found.',
          path,
          noindex: true,
        }
      }
      const editorial = retainedGameEditorialFor(game.src)
      const plain = stripHtml(
        editorial?.quickVerdict ||
          editorial?.shortTake ||
          game.description ||
          game.desc ||
          ''
      )
      return {
        title: `${game.name} — Play Free Online | ${SITE_NAME}`,
        description:
          plain.slice(0, 160) ||
          `Play ${game.name} free in your browser. ${game.type} game on ${SITE_NAME}.`,
        image: game.icon_520 || game.icon_193 || game.icon,
        path,
      }
    }
    case 'article-list':
      return {
        title: `Articles — Gaming News & Guides | ${SITE_NAME}`,
        description:
          `Editor picks, game impressions, and browser gaming trends from the ${SITE_NAME} team.`,
        path,
      }
    case 'article-detail': {
      const article = findArticleBySlug(route.params.slug)
      if (!article) {
        return {
          title: `Article Not Found — ${SITE_NAME}`,
          description: 'The requested article could not be found.',
          path,
          noindex: true,
        }
      }
      const byline = article.author ? ` By ${article.author}.` : ''
      const baseUrl = getSiteBaseUrl()
      return {
        title: `${article.title} | ${SITE_NAME}`,
        description: `${article.excerpt}${byline}`.slice(0, 160),
        image: articleCoverUrl(article),
        path,
        ogType: 'article',
        jsonLd: buildArticleJsonLdGraph(article, baseUrl),
      }
    }
    case 'about':
    case 'privacy':
    case 'terms': {
      const page = LEGAL_PAGES[route.name]
      return {
        title: `${page?.title ?? route.name} — ${SITE_NAME}`,
        description: page?.sections?.[0]?.paragraphs?.[0]?.slice(0, 160) ?? DEFAULT_DESCRIPTION,
        path,
      }
    }
    case 'not-found':
      return {
        title: `Page Not Found — ${SITE_NAME}`,
        description: 'The page you are looking for does not exist.',
        path,
        noindex: true,
      }
    default:
      return { title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION, path }
  }
}

function stripHtml(html) {
  if (!html) return ''
  const div = typeof document !== 'undefined' ? document.createElement('div') : null
  if (!div) return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
  div.innerHTML = html
  return (div.textContent || '').replace(/\s+/g, ' ').trim()
}

export function applyRouteSeo(route) {
  applySeo(seoForRoute(route))
}

function escapeAttr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
}

/**
 * @param {object} article
 * @param {string} baseUrl
 */
export function buildArticleJsonLdGraph(article, baseUrl) {
  const path = `/articles/${encodeURIComponent(article.slug)}`
  const url = baseUrl ? `${baseUrl}${path}` : path
  const image = resolveOgImage(articleCoverUrl(article), baseUrl)
  const minutes = articleReadingMinutes(article)

  const articleNode = {
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt || article.publishedAt,
    author: {
      '@type': 'Organization',
      name: article.author || SITE_NAME,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
    },
    image: image ? [image] : undefined,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    articleSection: articleCategoryLabel(article),
    timeRequired: `PT${minutes}M`,
  }

  const breadcrumb = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Articles',
        item: baseUrl ? `${baseUrl}/articles` : '/articles',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: article.title,
        item: url,
      },
    ],
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [articleNode, breadcrumb],
  }
}

function resolveOgImage(image, baseUrl) {
  if (!image) {
    return baseUrl ? `${baseUrl}${DEFAULT_OG_IMAGE}` : DEFAULT_OG_IMAGE
  }
  if (image.startsWith('http')) return image
  if (image.startsWith('/')) {
    return baseUrl ? `${baseUrl}${image}` : image
  }
  return gameAssetUrl(image)
}

/**
 * SSR / prerender: inject route-specific title, meta, and canonical into HTML.
 * @param {ReturnType<typeof seoForRoute>} meta
 */
export function renderSeoHead(meta = {}) {
  const baseUrl = getSiteBaseUrl()
  const title = meta.title || DEFAULT_TITLE
  const description = meta.description || DEFAULT_DESCRIPTION
  const image = resolveOgImage(meta.image, baseUrl)
  const path = meta.path || '/'
  const url = baseUrl ? `${baseUrl}${path}` : path

  const robots = meta.noindex
    ? '<meta name="robots" content="noindex, nofollow" />'
    : ''

  const ogType = meta.ogType || 'website'
  const jsonLdScripts = (meta.jsonLd ? [meta.jsonLd] : [])
    .filter(Boolean)
    .map(
      (node) =>
        `<script type="application/ld+json" data-llgame-jsonld="1">${JSON.stringify(node)}</script>`
    )
    .join('\n    ')

  return [
    `<title>${escapeAttr(title)}</title>`,
    `<meta name="description" content="${escapeAttr(description)}" />`,
    `<meta property="og:title" content="${escapeAttr(title)}" />`,
    `<meta property="og:description" content="${escapeAttr(description)}" />`,
    `<meta property="og:image" content="${escapeAttr(image)}" />`,
    `<meta property="og:url" content="${escapeAttr(url)}" />`,
    `<meta property="og:type" content="${escapeAttr(ogType)}" />`,
    `<meta property="og:site_name" content="${escapeAttr(SITE_NAME)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeAttr(title)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(description)}" />`,
    `<meta name="twitter:image" content="${escapeAttr(image)}" />`,
    `<link rel="canonical" href="${escapeAttr(url)}" />`,
    robots,
    jsonLdScripts,
  ]
    .filter(Boolean)
    .join('\n    ')
}
