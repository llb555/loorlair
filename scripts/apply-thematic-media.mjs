/**
 * Article images: only Part 1 single-game guides (8) use Funme Games CDN icons.
 * All other active articles use unique thematic stock photos.
 */
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { ARTICLE_MEDIA } from '../data/articles/media.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const mediaPath = path.join(__dirname, '../data/articles/media.js')

const GAME_CDN = ''
const ICON_SIZES = ['icon_520', 'icon_v_230', 'icon_193']
const usedUrls = new Set()

function takeUrl(url) {
  if (usedUrls.has(url)) return false
  usedUrls.add(url)
  return true
}

function gameIcon(gameSrc, name, alt, sizePreference = ICON_SIZES) {
  const sizes =
    typeof sizePreference === 'string'
      ? [sizePreference, ...ICON_SIZES.filter((s) => s !== sizePreference)]
      : sizePreference
  for (const size of sizes) {
    const url = `${gameSrc}/${size}.png`
    if (takeUrl(url)) {
      return {
        url,
        credit: `Game art: ${name} / Funme Games`,
        alt: alt || `${name} — free browser game on Funme Games`,
      }
    }
  }
  throw new Error(`No unused icon variant left for ${gameSrc}`)
}

const P = (id) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop`

const U = (photoId) =>
  `https://images.unsplash.com/photo-${photoId}?auto=format&fit=crop&w=800&q=80`

const px = (id, credit, alt) => {
  const url = P(id)
  if (!takeUrl(url)) throw new Error(`Duplicate stock image ${url}`)
  return { url, credit: `Photo: ${credit} / Pexels`, alt }
}

const us = (id, credit, alt) => {
  const url = U(id)
  if (!takeUrl(url)) throw new Error(`Duplicate stock image ${url}`)
  return { url, credit: `Photo: ${credit} / Unsplash`, alt }
}

/** Part 1 — eight single-game guides from articles.md */
const GAME_THEMATIC = {
  'jump-the-ladder-high-score-guide': {
    cover: gameIcon('/ttt', 'Jump the ladder', 'Jump the ladder arcade game on Funme Games'),
    sectionImages: {
      'controls-on-desktop-and-mobile': gameIcon(
        '/ttt',
        'Jump the ladder',
        'Jump the ladder mobile controls',
        'icon_v_230'
      ),
      'case-study-one-run-from-floor-6-to-floor-22': gameIcon(
        '/ttt',
        'Jump the ladder',
        'High-score ladder run in Jump the ladder',
        'icon_193'
      ),
    },
  },
  'skiing-big-challenge-obstacle-tips': {
    cover: gameIcon('/hxdtz', 'The big challenge of skiing', 'The big challenge of skiing downhill game'),
    sectionImages: {
      'the-three-obstacles-that-end-most-runs': gameIcon(
        '/hxdtz',
        'The big challenge of skiing',
        'Obstacle dodging in skiing game',
        'icon_v_230'
      ),
      'common-mistakes-on-cold-runs': gameIcon(
        '/hxdtz',
        'The big challenge of skiing',
        'Skiing run on a snowy track',
        'icon_193'
      ),
    },
  },
  'arithmetic-elimination-kids-math-tips': {
    cover: gameIcon('/ssdxc', 'Arithmetical elimination', 'Arithmetical elimination math puzzle game'),
    sectionImages: {
      'a-math-game-that-does-not-feel-like-homework': gameIcon(
        '/ssdxc',
        'Arithmetical elimination',
        'Kid-friendly number matching board',
        'icon_v_230'
      ),
      'case-study-clearing-a-level-12-board': gameIcon(
        '/ssdxc',
        'Arithmetical elimination',
        'Clearing a level 12 math board',
        'icon_193'
      ),
    },
  },
  'untie-the-rope-walkthrough': {
    cover: gameIcon('/jksz', 'Untie the rope', 'Untie the rope logic puzzle game'),
    sectionImages: {
      'step-by-step-clearing-method': gameIcon(
        '/jksz',
        'Untie the rope',
        'Untangling rope segments step by step',
        'icon_v_230'
      ),
      'case-study-level-8-with-two-outer-loops': gameIcon(
        '/jksz',
        'Untie the rope',
        'Level 8 rope puzzle layout',
        'icon_193'
      ),
    },
  },
  'food-lover-big-battle-winning-tricks': {
    cover: gameIcon('/chdzz', 'food lover Big battle', 'food lover Big battle multiplayer knockout game'),
    sectionImages: {
      'opening-position-matters': gameIcon(
        '/chdzz',
        'food lover Big battle',
        'Platform positioning in food lover Big battle',
        'icon_v_230'
      ),
      'common-mistakes-in-group-rooms': gameIcon(
        '/chdzz',
        'food lover Big battle',
        'Group room knockout match',
        'icon_193'
      ),
    },
  },
  'water-sort-puzzle-color-guide': {
    cover: gameIcon('/mmsz', 'Adorable water thief', 'Adorable water thief color-sort puzzle'),
    sectionImages: {
      'a-simple-clearing-order': gameIcon(
        '/mmsz',
        'Adorable water thief',
        'Color bottles sorting order',
        'icon_v_230'
      ),
      'case-study-finishing-a-6-bottle-board': gameIcon(
        '/mmsz',
        'Adorable water thief',
        'Finished six-bottle color board',
        'icon_193'
      ),
    },
  },
  'casual-mahjong-tile-match-rules': {
    cover: gameIcon('/jjllk', 'Fun Mahjong', 'Fun Mahjong tile-matching game'),
    sectionImages: {
      'mahjong-link-games-in-the-browser': gameIcon(
        '/jjllk',
        'Fun Mahjong',
        'Mahjong link tiles in the browser',
        'icon_v_230'
      ),
      'case-study-freeing-the-center-stack': gameIcon(
        '/jjllk',
        'Fun Mahjong',
        'Clearing the center tile stack',
        'icon_193'
      ),
    },
  },
  'stick-soldier-combat-tips': {
    cover: gameIcon('/stick-soldier', 'Stick Soldier', 'Stick Soldier arcade combat game'),
    sectionImages: {
      'spacing-and-dodging': gameIcon(
        '/stick-soldier',
        'Stick Soldier',
        'Spacing and dodging in Stick Soldier',
        'icon_v_230'
      ),
      'case-study-surviving-a-two-enemy-wave': gameIcon(
        '/stick-soldier',
        'Stick Soldier',
        'Surviving a two-enemy wave',
        'icon_193'
      ),
    },
  },
}

/** Lists, industry, policy — verified Pexels/Unsplash IDs matched to article topics */
const STOCK_THEMATIC = {
  'quick-five-minute-browser-games': {
    cover: px(669996, 'Arvind shakya', 'Alarm clock marking a short five-minute break'),
    sectionImages: {
      'why-five-minute-games-matter': px(
        4056723,
        'Karolina Grabowska',
        'Coffee break at a desk between tasks'
      ),
      'step-by-step-your-first-break-session': px(
        4033143,
        'MART PRODUCTION',
        'Stopwatch timing a quick game session'
      ),
    },
  },
  'best-educational-kids-html5-games': {
    cover: px(8613089, 'Katerina Holmes', 'Child learning with colorful numbers'),
    sectionImages: {
      'what-parents-usually-want-from-screen-time': px(
        8617848,
        'Katerina Holmes',
        'Parent helping a child with homework at home'
      ),
      'case-study-a-ten-minute-math-and-memory-block': px(
        8422085,
        'August de Richelieu',
        'Children learning together on a tablet'
      ),
    },
  },
  'relaxing-puzzle-games-for-evenings': {
    cover: px(3771069, 'Elina Fairytale', 'Calm evening tea after a long workday'),
    sectionImages: {
      'puzzles-as-an-off-ramp-from-the-workday': px(
        6620992,
        'Polina Zimmerman',
        'Jigsaw puzzle pieces spread on a wooden table'
      ),
      'step-by-step-a-calm-evening-puzzle-session': px(
        574071,
        'cottonbro studio',
        'Quiet evening puzzle time on a cozy couch'
      ),
    },
  },
  'free-multiplayer-browser-games-friends': {
    cover: px(7869113, 'RDNE Stock project', 'Friends playing a video game together on a couch'),
    sectionImages: {
      'multiplayer-without-an-app-lobby': px(
        4426510,
        'cottonbro studio',
        'Friends sharing phones to join the same online room'
      ),
      'case-study-friday-knockout-night-with-food-lover-big-battle': px(
        3184418,
        'fauxels',
        'Group laughing during a casual Friday game night'
      ),
    },
  },
  'top-casual-arcade-html5-games': {
    cover: px(7915257, 'cottonbro studio', 'Neon-lit retro arcade cabinets in a row'),
    sectionImages: {
      'what-the-arcade-row-covers': px(
        3166120,
        'cottonbro studio',
        'Close-up of a classic arcade joystick and buttons'
      ),
      'step-by-step-sample-three-arcade-titles-in-one-sitting': px(
        821736,
        'Lucas Pezeta',
        'Hands holding a game controller during an arcade session'
      ),
    },
  },
  'retro-classic-browser-games': {
    cover: px(2838784, 'cottonbro studio', 'Retro gaming setup with vintage controllers'),
    sectionImages: {
      'old-mechanics-new-delivery': px(
        3945689,
        'cottonbro studio',
        'Pixel-style retro game on a modern screen'
      ),
      'case-study-rediscovering-brick-out-on-a-shared-tablet': px(
        531880,
        'Katerina Holmes',
        'Family gathered around a shared tablet'
      ),
    },
  },
  'find-new-games-on-cachgames': {
    cover: px(196645, 'Lisa Fotios', 'Person browsing on a laptop to discover new titles'),
    sectionImages: {
      'method-1-home-new-games-row': px(
        1181671,
        'Lukas',
        'Laptop open on a game portal homepage'
      ),
      'step-by-step-your-weekly-five-minute-discovery-pass': px(
        7688336,
        'cottonbro studio',
        'Scrolling a phone to browse new game releases'
      ),
    },
  },
  'fix-lag-free-browser-games': {
    cover: px(7772574, 'cottonbro studio', 'Cleaning a laptop keyboard to improve performance'),
    sectionImages: {
      'step-1-clear-cache-and-reload': px(
        680187,
        'cottonbro studio',
        'Maintaining a laptop before reloading a browser game'
      ),
      'common-mistakes-that-keep-games-laggy': px(
        4226119,
        'cottonbro studio',
        'Too many browser tabs open at once slowing the machine'
      ),
    },
  },
  'html5-gaming-beginners-guide': {
    cover: px(4968548, 'cottonbro studio', 'Beginner opening a browser game on a laptop'),
    sectionImages: {
      'pick-a-genre-first-not-a-title': px(
        7775354,
        'cottonbro studio',
        'Choosing a game genre on a computer before picking a title'
      ),
    },
  },
  'parents-guide-browser-games': {
    cover: px(8613311, 'Katerina Holmes', 'Parent sitting with a child using a tablet'),
    sectionImages: {
      'why-browser-games-need-the-same-attention-as-apps': px(
        4260321,
        'August de Richelieu',
        'Family on a couch sharing one screen together'
      ),
    },
  },
  'how-we-review-browser-games': {
    cover: px(6477864, 'Tima Miroshnichenko', 'Editorial checklist on a clipboard'),
    sectionImages: {
      'what-we-test-before-featuring-a-game': px(
        3184416,
        'fauxels',
        'Reviewer testing load time and controls on a laptop'
      ),
    },
  },
  'html5-browser-games-boom-2026': {
    cover: px(788946, 'Adrienn', 'Hand holding a smartphone for instant browser play'),
    sectionImages: {
      'instant-play-beat-the-install-queue': px(
        699122,
        'Lisa Fotios',
        'Smartphone screen filled with app store install icons'
      ),
      'case-study-switching-from-app-clutter-to-browser-bookmarks': px(
        1024311,
        'cottonbro studio',
        'Organized laptop workspace with browser bookmarks ready'
      ),
    },
  },
  'browser-games-vs-downloadable-apps': {
    cover: px(267350, 'Lisa Fotios', 'Phone crowded with downloadable mobile apps'),
    sectionImages: {
      'where-browser-games-pull-ahead': px(
        7688460,
        'cottonbro studio',
        'Opening a game in a browser tab without installing anything'
      ),
      'step-by-step-try-before-you-install-week': px(
        196650,
        'Christina Morillo',
        'Developer workspace with browser tabs for trying games first'
      ),
    },
  },
  'h5-ads-iap-monetization': {
    cover: px(6466144, 'Tima Miroshnichenko', 'Marketing charts on a laptop for free-to-play revenue'),
    sectionImages: {
      'dual-mode-is-the-default': us(
        '1460925895917-afdab827c52f',
        'Carlos Muza',
        'Analytics dashboard tracking ads and in-app purchases'
      ),
    },
  },
  'home-row-sensitive-game-policy': {
    cover: px(3184465, 'fauxels', 'Editorial team meeting about featured home-row picks'),
    sectionImages: {
      'what-we-deprioritize-on-the-home-page': px(
        552154,
        'Katerina Holmes',
        'Family-friendly games prioritized for the front page'
      ),
    },
  },
  'embedded-game-licensing-for-players': {
    cover: px(268533, 'Christina Morillo', 'Programming code on a monitor showing web embed structure'),
    sectionImages: {
      'what-an-iframe-embed-actually-is': px(
        577585,
        'cottonbro studio',
        'Web developer working on an embedded page frame'
      ),
    },
  },
  'family-safety-embedded-browser-games': {
    cover: px(356056, 'George Dolgikh', 'Parent and child doing a supervised activity together'),
    sectionImages: {
      'the-two-minute-co-play-preview': px(
        4481322,
        'Katerina Holmes',
        'Caregiver co-playing a browser game with a child first'
      ),
    },
  },
  'browser-game-accessibility-practical-guide': {
    cover: px(5685841, 'cottonbro studio', 'Hands using a keyboard with accessibility in mind'),
    sectionImages: {
      'accessibility-varies-wildly-between-embeds': px(
        7109469,
        'SHVETS production',
        'Inclusive design and accessibility testing on a device'
      ),
    },
  },
  'browser-storage-scores-embeds-explained': {
    cover: px(1181244, 'ThisIsEngineering', 'Engineering view of digital data storage systems'),
    sectionImages: {
      'where-browser-games-actually-keep-your-progress': px(
        325229,
        'Pixabay',
        'Server racks representing where local browser data is stored'
      ),
    },
  },
  'curating-home-row-seasonal-picks': {
    cover: px(1308881, 'Lisa Fotios', 'Autumn leaves for a seasonal home-row theme'),
    sectionImages: {
      'the-home-page-is-an-editorial-choice-not-a-ranking': px(
        1303098,
        'Lisa Fotios',
        'Halloween pumpkins as a timed seasonal editorial pick'
      ),
    },
  },
  'brick-breaker-classic-history': {
    cover: px(7264933, 'cottonbro studio', 'Classic arcade cabinet lighting for brick-breaker heritage'),
    sectionImages: {
      'playing-today-on-cachgames': px(
        3165335,
        'MART PRODUCTION',
        'Arcade-style paddle game running on a modern display'
      ),
      'case-study-beating-a-high-score-wall-in-brick-out': px(
        1633525,
        'Anna Shvets',
        'Focused player chasing a high score on an arcade title'
      ),
    },
  },
  'memory-puzzle-games-brain-health': {
    cover: px(7176316, 'SHVETS production', 'Brain model representing memory training benefits'),
    sectionImages: {
      'what-memory-games-ask-you-to-do': px(
        5942755,
        'cottonbro studio',
        'Matching pairs of cards on a memory board'
      ),
      'case-study-a-family-memory-board-routine': px(
        5632393,
        'SHVETS production',
        'Brain-shaped puzzle symbolizing recall and pattern matching'
      ),
    },
  },
}

const THEMATIC = { ...GAME_THEMATIC, ...STOCK_THEMATIC }

for (const [slug, entry] of Object.entries(THEMATIC)) {
  const urls = [entry.cover.url, ...Object.values(entry.sectionImages).map((i) => i.url)]
  for (const u of urls) {
    if (!usedUrls.has(u)) {
      throw new Error(`URL not registered: ${u} in ${slug}`)
    }
  }
}

if (usedUrls.size !== 85) {
  throw new Error(`Expected 85 unique URLs, got ${usedUrls.size}`)
}

for (const [slug, thematic] of Object.entries(THEMATIC)) {
  ARTICLE_MEDIA[slug] = thematic
}

function serializeImage(img, indent) {
  const lines = [
    `${indent}url: ${JSON.stringify(img.url)},`,
    `${indent}credit: ${JSON.stringify(img.credit)},`,
  ]
  if (img.alt) lines.push(`${indent}alt: ${JSON.stringify(img.alt)},`)
  return lines.join('\n')
}

const blocks = Object.entries(ARTICLE_MEDIA).map(([slug, entry]) => {
  const sectionLines = entry.sectionImages
    ? Object.entries(entry.sectionImages).map(([key, img]) => {
        return `      ${JSON.stringify(key)}: {\n${serializeImage(img, '        ')}\n      },`
      })
    : []

  const sectionBlock = sectionLines.length
    ? `\n    sectionImages: {\n${sectionLines.join('\n')}\n    },`
    : ''

  return `  ${JSON.stringify(slug)}: {\n    cover: {\n${serializeImage(entry.cover, '      ')}\n    },${sectionBlock}\n  },`
})

const header = `/**
 * Article images: 8 single-game guides use Funme Games CDN art; all other active articles use unique thematic stock.
 */
const U = (photoId) =>
  \`https://images.unsplash.com/photo-\${photoId}?auto=format&fit=crop&w=800&q=80\`

const P = (id) =>
  \`https://images.pexels.com/photos/\${id}/pexels-photo-\${id}.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop\`

/** @type {Record<string, { cover: { url: string, credit: string, alt?: string }, sectionImages?: Record<string, { url: string, credit: string, alt?: string }> }>} */
export const ARTICLE_MEDIA = {
`

const footer = `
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

fs.writeFileSync(mediaPath, header + blocks.join('\n') + '\n}\n' + footer)

const gameCount = Object.values(GAME_THEMATIC).reduce(
  (n, e) => n + 1 + Object.keys(e.sectionImages).length,
  0
)
const stockCount = usedUrls.size - gameCount
console.log('Updated', Object.keys(THEMATIC).length, 'active articles')
console.log('Game CDN images:', gameCount, '| Thematic stock:', stockCount)
console.log('Unique image URLs:', usedUrls.size)
