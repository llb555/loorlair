/** Editorial categories for filters, related articles, and badges. */
export const ARTICLE_CATEGORIES = [
  { id: 'guides', label: 'Guides & How-To' },
  { id: 'industry', label: 'Industry & Trends' },
  { id: 'reviews', label: 'Reviews & Stories' },
]

/** @type {Record<string, string>} */
export const ARTICLE_CATEGORY_BY_SLUG = {
  "animation-details-mini-games": "industry",
  "balatros-roguelike-card-revolution": "reviews",
  "beginner-friendly-browser-games": "guides",
  "best-games-two-minute-breaks": "guides",
  "brain-games-for-students": "guides",
  "cadence-of-hyrules-rhythmic-revolution-when-the-legend-of-zelda-meets-rhythm-games": "reviews",
  "casual-games-fragmented-entertainment": "industry",
  "color-psychology-game-scenes": "industry",
  "competitive-mini-games": "guides",
  "content-warnings-viral-spread": "reviews",
  "cute-cartoon-art-style-games": "industry",
  "difficulty-scaling-infinite-mode": "guides",
  "entertainment-vs-self-discipline-balance": "industry",
  "evolution-browser-racing-games": "guides",
  "exploration-games-random-maps": "guides",
  "focus-mode-gaming-without-wasting-time": "guides",
  "future-lightweight-web-games": "industry",
  "game-bgm-and-mood": "industry",
  "games-for-commute-travel": "guides",
  "group-games-for-parties": "guides",
  "half-life-alyxs-vr-revolution": "reviews",
  "hidden-mechanics-casual-browser-games": "guides",
  "hidden-shortcuts-hard-levels": "guides",
  "hidden-streak-bonus-rules": "guides",
  "idle-afk-games-lifestyle": "guides",
  "journeys-wordless-poetry-how-music-composes-a-spiritual-pilgrimage": "reviews",
  "light-games-low-end-devices": "guides",
  "loot-lair-bouncing-peas-clicker-2026-06": "reviews",
  "loot-lair-card-solitaire-browser-2026-06": "guides",
  "loot-lair-editors-choice-how-we-pick-2026-07": "guides",
  "loot-lair-eliminate-combo-chains-2026-06": "guides",
  "loot-lair-food-lover-big-battle-2026-06": "reviews",
  "loot-lair-game-cdn-split-2026-06": "industry",
  "loot-lair-mobile-browser-controls-2026-06": "industry",
  "loot-lair-one-click-genre-sampler-2026-07": "guides",
  "loot-lair-saying-no-to-another-tab-2026-07": "guides",
  "loot-lair-scroll-rows-vs-grids-2026-06": "industry",
  "loot-lair-skiing-challenge-winter-2026-07": "reviews",
  "manor-lords-medieval-city-building": "reviews",
  "match-3-vs-merge-games": "guides",
  "microsoft-flight-simulators-earth-replica": "reviews",
  "multiplayer-mini-games-social": "guides",
  "no-download-browser-games-growth-2026": "industry",
  "pause-reset-mechanisms-browser-games": "guides",
  "pro-tricks-physics-puzzle-games": "guides",
  "puzzle-games-brain-training": "guides",
  "quiet-healing-games-at-night": "guides",
  "random-generation-algorithms-mini-games": "guides",
  "rare-props-adventure-games": "guides",
  "red-dead-redemption-2s-detail-obsession": "reviews",
  "retro-arcade-browser-games": "guides",
  "secret-combo-rules-match-games": "guides",
  "sound-effect-design-games": "industry",
  "speed-boost-delay-parkour-games": "guides",
  "sports-mini-games-physics": "guides",
  "stickman-games-charm": "guides",
  "stress-relief-games-after-work": "guides",
  "the-fallout-series-nostalgic-gold-songs-how-oldies-build-post-apocalyptic-black-humor": "reviews",
  "the-last-of-us-guitar-narration-how-a-wooden-guitar-conveys-warmth-in-the-post-apocalypse": "reviews",
  "visual-design-secrets-popular-games": "industry",
  "why-physics-games-are-relaxing": "guides",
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
