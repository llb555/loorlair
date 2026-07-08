import fs from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'
import { listArticleSlugs } from '../../lib/articles-codegen.mjs'

const PIPELINE_ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')

const DEFAULT_SEEDS = {
  guides: [
    { slugHint: 'quick-casual-session-games', titleHint: 'Quick Casual Sessions: Games That Fit a 10-Minute Break' },
    { slugHint: 'keyboard-friendly-browser-puzzles', titleHint: 'Keyboard-Friendly Browser Puzzles Worth Bookmarking' },
    { slugHint: 'family-couch-co-op-browser', titleHint: 'Couch-Friendly Browser Games for Shared Screens' },
    { slugHint: 'low-data-mobile-html5-games', titleHint: 'Low-Data HTML5 Games for Spotty Mobile Networks' },
  ],
  industry: [
    { slugHint: 'html5-instant-play-habits-2026', titleHint: 'Why Instant-Play Browser Games Still Win in 2026' },
    { slugHint: 'browser-game-tab-discipline', titleHint: 'Tab Discipline: Keeping Browser Games Fast on Busy PCs' },
    { slugHint: 'html5-accessibility-basics', titleHint: 'Accessibility Basics for Casual HTML5 Game Sites' },
    { slugHint: 'school-friendly-browser-games', titleHint: 'What School-Friendly Browser Games Actually Look Like' },
  ],
  reviews: [
    { slugHint: 'cozy-indie-browser-mood', titleHint: 'Cozy Browser Sessions: When Small Games Beat Long Campaigns' },
    { slugHint: 'retro-pixel-browser-charm', titleHint: 'Pixel Charm in the Browser: Why Retro Titles Still Hook Us' },
  ],
}

const CATEGORY_CYCLE = ['guides', 'industry', 'guides', 'industry', 'reviews']

/** Stable per-site offset so the same calendar day picks different categories/seeds. */
function siteDayOffset(domain = '') {
  let h = 0
  for (let i = 0; i < domain.length; i++) {
    h = (Math.imul(31, h) + domain.charCodeAt(i)) >>> 0
  }
  return h % 17
}

export async function loadTopicSeeds(portal, seedsPath) {
  if (seedsPath) {
    try {
      return JSON.parse(await fs.readFile(seedsPath, 'utf8'))
    } catch {
      /* fall through */
    }
  }
  try {
    return JSON.parse(
      await fs.readFile(path.join(PIPELINE_ROOT, 'topic-seeds.json'), 'utf8'),
    )
  } catch {
    return DEFAULT_SEEDS
  }
}

function slugifyHint(hint, date) {
  const base = String(hint || 'browser-game-article')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
  return base.includes(date) ? base : `${base}-${date.slice(0, 7)}`
}

/**
 * @param {object} portal from discoverPortal
 * @param {string} [dateISO] YYYY-MM-DD
 */
export async function pickDailyTopic(portal, dateISO = new Date().toISOString().slice(0, 10)) {
  const existing = new Set(await listArticleSlugs(portal.articlesDir))
  const seeds = await loadTopicSeeds(portal, portal.topicSeedsFile)
  const dayIndex = Math.floor(
    (Date.parse(dateISO) - Date.parse('2026-01-01')) / 86400000,
  )
  const offset = siteDayOffset(portal.siteDomain)
  const shiftedDay = dayIndex + offset
  const category =
    CATEGORY_CYCLE[
      ((shiftedDay % CATEGORY_CYCLE.length) + CATEGORY_CYCLE.length) %
        CATEGORY_CYCLE.length
    ]
  const pool = seeds[category] || DEFAULT_SEEDS[category] || []

  for (let i = 0; i < pool.length; i++) {
    const seed = pool[(shiftedDay + i) % pool.length]
    const slug = slugifyHint(seed.slugHint || seed.titleHint, dateISO)
    if (!existing.has(slug)) {
      return {
        date: dateISO,
        category,
        slug,
        titleHint: seed.titleHint || seed.title,
        angle: seed.angle || '',
        featured: category === 'reviews' && dayIndex % 14 === 0,
      }
    }
  }

  const fallbackSlug = `browser-gaming-notes-${dateISO}`
  return {
    date: dateISO,
    category,
    slug: existing.has(fallbackSlug) ? `${fallbackSlug}-${dayIndex}` : fallbackSlug,
    titleHint: `Browser Gaming Notes for ${dateISO}`,
    angle: 'Practical tips for free HTML5 play',
    featured: false,
  }
}
