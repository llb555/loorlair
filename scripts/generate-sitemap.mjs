/**
 * Generate public/sitemap.xml and public/robots.txt with absolute URLs.
 *
 * Set VITE_SITE_URL in .env or environment before build, e.g.:
 *   VITE_SITE_URL=https://www.example.com npm run generate:sitemap
 */
import fs from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'
import gamesData from '../data/games.js'
import { filterDelistedGames } from '../data/delistedGames.js'
import articlesData from '../data/articles.js'
import { GAME_CATEGORIES } from '../data/gameCategories.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.join(__dirname, '..')
const PUBLIC = path.join(ROOT, 'public')

const SITE_URL = (process.env.VITE_SITE_URL || 'https://loot-lair.com').replace(/\/$/, '')
const LASTMOD = new Date().toISOString().slice(0, 10)

function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function urlEntry(loc, { changefreq = 'weekly', priority = '0.5', lastmod = LASTMOD } = {}) {
  return `  <url>
    <loc>${escapeXml(loc)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`
}

function gamePlayPath(src) {
  const slug = (src || '').replace(/^\//, '')
  return `/games/play/${encodeURIComponent(slug)}`
}

function collectUrls() {
  const urls = []

  urls.push({
    loc: `${SITE_URL}/games`,
    changefreq: 'daily',
    priority: '1.0',
  })
  urls.push({
    loc: `${SITE_URL}/articles`,
    changefreq: 'weekly',
    priority: '0.9',
    lastmod: LASTMOD,
  })
  urls.push({
    loc: `${SITE_URL}/games/search`,
    changefreq: 'weekly',
    priority: '0.5',
  })

  for (const key of ['about', 'privacy', 'terms']) {
    urls.push({
      loc: `${SITE_URL}/${key}`,
      changefreq: 'monthly',
      priority: '0.4',
    })
  }

  for (const cat of GAME_CATEGORIES) {
    if (!cat?.id) continue
    urls.push({
      loc: `${SITE_URL}/games/category/${encodeURIComponent(cat.id)}`,
      changefreq: 'weekly',
      priority: '0.8',
    })
  }

  for (const game of filterDelistedGames(gamesData)) {
    if (!game?.src) continue
    urls.push({
      loc: `${SITE_URL}${gamePlayPath(game.src)}`,
      changefreq: 'monthly',
      priority: '0.7',
    })
  }

  for (const article of articlesData) {
    if (!article?.slug) continue
    const articleLastmod = (article.updatedAt || article.publishedAt || LASTMOD).slice(0, 10)
    urls.push({
      loc: `${SITE_URL}/articles/${encodeURIComponent(article.slug)}`,
      changefreq: 'monthly',
      priority: '0.75',
      lastmod: articleLastmod,
    })
  }

  return urls
}

function buildSitemapXml(urls) {
  const body = urls
    .map((u) =>
      urlEntry(u.loc, {
        changefreq: u.changefreq,
        priority: u.priority,
        lastmod: u.lastmod || LASTMOD,
      })
    )
    .join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`
}

function buildRobotsTxt() {
  return `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`
}

async function main() {
  const urls = collectUrls()
  const sitemap = buildSitemapXml(urls)
  const robots = buildRobotsTxt()

  await fs.mkdir(PUBLIC, { recursive: true })
  await fs.writeFile(path.join(PUBLIC, 'sitemap.xml'), sitemap, 'utf8')
  await fs.writeFile(path.join(PUBLIC, 'robots.txt'), robots, 'utf8')

  console.log(`Site URL: ${SITE_URL}`)
  console.log(`Wrote ${urls.length} URLs → public/sitemap.xml`)
  console.log(`Wrote public/robots.txt`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
