#!/usr/bin/env node
/** Scrape editorial articles from live loot-lair.com sitemap. */
import fs from 'node:fs'

const SITE = 'https://loot-lair.com'
const UA = 'Mozilla/5.0 (compatible; LootLairArticleImport/1.0)'

const SLUGS = [
  'balatros-roguelike-card-revolution',
  'cadence-of-hyrules-rhythmic-revolution-when-the-legend-of-zelda-meets-rhythm-games',
  'content-warnings-viral-spread',
  'half-life-alyxs-vr-revolution',
  'journeys-wordless-poetry-how-music-composes-a-spiritual-pilgrimage',
  'manor-lords-medieval-city-building',
  'microsoft-flight-simulators-earth-replica',
  'red-dead-redemption-2s-detail-obsession',
  'the-fallout-series-nostalgic-gold-songs-how-oldies-build-post-apocalyptic-black-humor',
  'the-last-of-us-guitar-narration-how-a-wooden-guitar-conveys-warmth-in-the-post-apocalypse',
]

function stripHtml(html) {
  return html
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, ' ')
    .trim()
}

function extractArticle(html, slug) {
  const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)
  const title = h1 ? stripHtml(h1[1]) : slug

  const posterMatch = html.match(/\/articles\/(poster\d+\.png)/i)
  const poster = posterMatch ? posterMatch[1] : null

  const articleBlock =
    html.match(/class="[^"]*article[^"]*"[\s\S]*?<\/article>/i)?.[0] ||
    html.match(/<main[\s\S]*?<\/main>/i)?.[0] ||
    html

  const paragraphs = []
  for (const m of articleBlock.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)) {
    const text = stripHtml(m[1])
    if (text.length > 50 && !text.includes('Copyright') && !text.includes('adsbygoogle')) {
      paragraphs.push(text)
    }
  }

  const headings = []
  for (const m of articleBlock.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)) {
    const text = stripHtml(m[1])
    if (text) headings.push(text)
  }

  return { slug, title, poster, paragraphs, headings }
}

const results = []
for (const slug of SLUGS) {
  const url = `${SITE}/articles/${slug}`
  const res = await fetch(url, { headers: { 'User-Agent': UA }, redirect: 'follow' })
  if (!res.ok) {
    console.error('FAIL', slug, res.status)
    continue
  }
  const html = await res.text()
  results.push(extractArticle(html, slug))
  console.log('OK', slug, results.at(-1).paragraphs.length, 'paras')
}

fs.writeFileSync(
  new URL('../data/articles/loot-lair-scraped.json', import.meta.url),
  JSON.stringify(results, null, 2),
)
console.log('Wrote', results.length, 'articles')
