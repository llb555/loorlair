/**
 * Article images: thematic stock from Unsplash / Pexels (safe, non-violent).
 */
const U = (photoId) =>
  `https://images.unsplash.com/photo-${photoId}?auto=format&fit=crop&w=800&q=80`

const P = (id) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop`

/** @type {Record<string, { cover: { url: string, credit: string, alt?: string }, sectionImages?: Record<string, { url: string, credit: string, alt?: string }> }>} */
export const ARTICLE_MEDIA = {
  "loot-lair-saying-no-to-another-tab-2026-07": {
    cover: {
      url: "https://images.pexels.com/photos/3760263/pexels-photo-3760263.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop",
      credit: "Photo: Pexels",
      alt: "Person at a laptop and phone during a focused work session",
    },
  },
  "loot-lair-editors-choice-how-we-pick-2026-07": {
    cover: {
      url: "https://images.pexels.com/photos/6177590/pexels-photo-6177590.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop",
      credit: "Photo: Cup of Couple / Pexels",
      alt: "Clean white desk with keyboard, notebook, and water glass arranged for editorial work",
    },
  },
  "loot-lair-skiing-challenge-winter-2026-07": {
    cover: {
      url: "https://images.pexels.com/photos/896815/pexels-photo-896815.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop",
      credit: "Photo: Jure Siric / Pexels",
      alt: "Snow-covered ski slope running between dark forested hills",
    },
  },
    "loot-lair-one-click-genre-sampler-2026-07": {
    cover: {
      url: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80",
      credit: "Photo: Unsplash",
      alt: "Office laptop ready for switching between short browser games",
    },
  },
    "loot-lair-mobile-browser-controls-2026-06": {
    cover: {
      url: "/images/articles/daily-covers-2026-06-30/loot-lair-mobile-browser-controls-2026-06.png",
      credit: "Loot-lair Games Editorial Illustration",
      alt: "Stylized mobile browser controls cover illustration for Loot-lair Games",
    },
  },
  "loot-lair-card-solitaire-browser-2026-06": {
    cover: {
      url: "https://images.pexels.com/photos/358504/pexels-photo-358504.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop",
      credit: "Photo: Pexels",
      alt: "Flat-lay of playing cards and a cup of coffee on a wooden desk, a calm game session",
    },
  },
  "loot-lair-eliminate-combo-chains-2026-06": {
    cover: {
      url: "https://images.pexels.com/photos/4050291/pexels-photo-4050291.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop",
      credit: "Photo: Pexels",
      alt: "Colorful puzzle pieces arranged on a table",
    },
  },
  "loot-lair-game-cdn-split-2026-06": {
    cover: {
      url: "https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop",
      credit: "Photo: Pixabay / Pexels",
      alt: "Fiber optic lights representing network traffic",
    },
  },
  "loot-lair-food-lover-big-battle-2026-06": {
    cover: {
      url: "https://games.olgjoy.com/chdzz/icon_520.png",
      credit: "Game art: food lover Big battle / Olgjoy",
      alt: "food lover Big battle multiplayer knockout game",
    },
  },
  "loot-lair-bouncing-peas-clicker-2026-06": {
    cover: {
      url: "https://images.pexels.com/photos/5081392/pexels-photo-5081392.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop",
      credit: "Photo: cottonbro studio / Pexels",
      alt: "Bright arcade-style buttons and colorful game controls",
    },
  },
  "loot-lair-scroll-rows-vs-grids-2026-06": {
    cover: {
      url: "https://images.pexels.com/photos/1925536/pexels-photo-1925536.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop",
      credit: "Photo: Lukas / Pexels",
      alt: "App icons arranged in a grid on a tablet screen",
    },
  },
  "balatros-roguelike-card-revolution": {
    cover: {
      url: P('8422088'),
      credit: "Photo: Pavel Danilyuk / Pexels",
      alt: "Playing cards laid out on a dark table",
    },
  },
  "cadence-of-hyrules-rhythmic-revolution-when-the-legend-of-zelda-meets-rhythm-games": {
    cover: {
      url: P('1763075'),
      credit: "Photo: Pixabay / Pexels",
      alt: "Musical notes and rhythm concept on sheet music",
    },
  },
  "content-warnings-viral-spread": {
    cover: {
      url: P('3184465'),
      credit: "Photo: fauxels / Pexels",
      alt: "Friends gathered around a laptop laughing together",
    },
  },
  "half-life-alyxs-vr-revolution": {
    cover: {
      url: P('8386440'),
      credit: "Photo: cottonbro studio / Pexels",
      alt: "Person wearing a VR headset in a dim room",
    },
  },
  "journeys-wordless-poetry-how-music-composes-a-spiritual-pilgrimage": {
    cover: {
      url: P('2387873'),
      credit: "Photo: Pixabay / Pexels",
      alt: "Desert dunes at sunset with long shadows",
    },
  },
  "manor-lords-medieval-city-building": {
    cover: {
      url: P('2034335'),
      credit: "Photo: Pixabay / Pexels",
      alt: "Medieval castle on a hill overlooking countryside",
    },
  },
  "microsoft-flight-simulators-earth-replica": {
    cover: {
      url: P('237272'),
      credit: "Photo: Pixabay / Pexels",
      alt: "Airplane wing above clouds at sunrise",
    },
  },
  "red-dead-redemption-2s-detail-obsession": {
    cover: {
      url: P('358042'),
      credit: "Photo: Pixabay / Pexels",
      alt: "Horse and rider on open prairie at sunset",
    },
  },
  "the-fallout-series-nostalgic-gold-songs-how-oldies-build-post-apocalyptic-black-humor": {
    cover: {
      url: P('1762851'),
      credit: "Photo: Pixabay / Pexels",
      alt: "Vintage radio on a wooden shelf",
    },
  },
  "the-last-of-us-guitar-narration-how-a-wooden-guitar-conveys-warmth-in-the-post-apocalypse": {
    cover: {
      url: P('210922'),
      credit: "Photo: Pixabay / Pexels",
      alt: "Acoustic guitar leaning against a wall in warm light",
    },
  },

  "hidden-mechanics-casual-browser-games": {
    cover: {
      url: P('442576'),
      credit: "Photo: rawpixel.com / Pexels",
      alt: "Children playing a colorful board game together",
    },
  },
  "speed-boost-delay-parkour-games": {
    cover: {
      url: P('1313824'),
      credit: "Photo: Pixabay / Pexels",
      alt: "Hand holding a game controller in front of a screen",
    },
  },
  "secret-combo-rules-match-games": {
    cover: {
      url: P('2609107'),
      credit: "Photo: JESHOOTS.com / Pexels",
      alt: "Gaming keyboard and mouse on a desk",
    },
  },
  "random-generation-algorithms-mini-games": {
    cover: {
      url: P('267385'),
      credit: "Photo: cottonbro studio / Pexels",
      alt: "Person playing a mobile puzzle game on a phone",
    },
  },
  "pro-tricks-physics-puzzle-games": {
    cover: {
      url: P('442584'),
      credit: "Photo: Pixabay / Pexels",
      alt: "Close-up of hands typing on a laptop keyboard",
    },
  },
  "pause-reset-mechanisms-browser-games": {
    cover: {
      url: P('1293266'),
      credit: "Photo: Suzy Hazelwood / Pexels",
      alt: "Colorful puzzle pieces scattered on a table",
    },
  },
  "hidden-streak-bonus-rules": {
    cover: {
      url: P('373543'),
      credit: "Photo: Burst / Pexels",
      alt: "Laptop open on a wooden desk with coffee",
    },
  },
  "rare-props-adventure-games": {
    cover: {
      url: P('274422'),
      credit: "Photo: Katerina Holmes / Pexels",
      alt: "Friends laughing while playing a casual game",
    },
  },
  "difficulty-scaling-infinite-mode": {
    cover: {
      url: P('371924'),
      credit: "Photo: Pixabay / Pexels",
      alt: "Retro arcade cabinet with glowing screen",
    },
  },
  "hidden-shortcuts-hard-levels": {
    cover: {
      url: P('270640'),
      credit: "Photo: Startup Stock Photos / Pexels",
      alt: "Person using a laptop in a bright office",
    },
  },
  "why-physics-games-are-relaxing": {
    cover: {
      url: P('248079'),
      credit: "Photo: Pixabay / Pexels",
      alt: "Smartphone displaying a simple mobile game",
    },
  },
  "stickman-games-charm": {
    cover: {
      url: P('1758144'),
      credit: "Photo: Andrea Piacquadio / Pexels",
      alt: "Stick figure doodles on a notebook beside a tablet",
    },
  },
  "match-3-vs-merge-games": {
    cover: {
      url: P('1516680'),
      credit: "Photo: Miguel Á. Padriñán / Pexels",
      alt: "Bright candy-colored blocks arranged in rows",
    },
  },
  "evolution-browser-racing-games": {
    cover: {
      url: P('1633525'),
      credit: "Photo: Pixabay / Pexels",
      alt: "Racing game displayed on a curved monitor",
    },
  },
  "puzzle-games-brain-training": {
    cover: {
      url: P('355952'),
      credit: "Photo: Pixabay / Pexels",
      alt: "Sudoku puzzle book open on a table",
    },
  },
  "retro-arcade-browser-games": {
    cover: {
      url: P('2838784'),
      credit: "Photo: rawpixel.com / Pexels",
      alt: "Retro joystick and pixel art on a screen",
    },
  },
  "exploration-games-random-maps": {
    cover: {
      url: P('842554'),
      credit: "Photo: Pixabay / Pexels",
      alt: "Top-down view of a fantasy map with dice",
    },
  },
  "sports-mini-games-physics": {
    cover: {
      url: P('207924'),
      credit: "Photo: Pixabay / Pexels",
      alt: "Soccer ball on grass near a goal net",
    },
  },
  "idle-afk-games-lifestyle": {
    cover: {
      url: P('414612'),
      credit: "Photo: Pixabay / Pexels",
      alt: "Calm idle game scene with growing plants on a tablet",
    },
  },
  "multiplayer-mini-games-social": {
    cover: {
      url: P('1375139'),
      credit: "Photo: cottonbro studio / Pexels",
      alt: "Two people sharing one screen for a mini-game",
    },
  },
  "best-games-two-minute-breaks": {
    cover: {
      url: P('1239291'),
      credit: "Photo: Andrea Piacquadio / Pexels",
      alt: "Alarm clock next to a phone showing a quick game",
    },
  },
  "games-for-commute-travel": {
    cover: {
      url: P('3165335'),
      credit: "Photo: Pixabay / Pexels",
      alt: "Traveler playing on a phone while waiting at a station",
    },
  },
  "stress-relief-games-after-work": {
    cover: {
      url: P('313782'),
      credit: "Photo: Pixabay / Pexels",
      alt: "Person relaxing on a couch with a tablet after work",
    },
  },
  "brain-games-for-students": {
    cover: {
      url: P('1092644'),
      credit: "Photo: Pixabay / Pexels",
      alt: "Student studying with a brain-training app on a laptop",
    },
  },
  "light-games-low-end-devices": {
    cover: {
      url: P('3861969'),
      credit: "Photo: Pixabay / Pexels",
      alt: "Older budget laptop running a lightweight browser game",
    },
  },
  "group-games-for-parties": {
    cover: {
      url: P('442585'),
      credit: "Photo: Kaboompics.com / Pexels",
      alt: "Party guests gathered around a laptop game",
    },
  },
  "quiet-healing-games-at-night": {
    cover: {
      url: P('268533'),
      credit: "Photo: rawpixel.com / Pexels",
      alt: "Soft lamp light over a quiet night gaming session",
    },
  },
  "focus-mode-gaming-without-wasting-time": {
    cover: {
      url: P('1181677'),
      credit: "Photo: Pixabay / Pexels",
      alt: "Timer and checklist beside a focused gaming session",
    },
  },
  "beginner-friendly-browser-games": {
    cover: {
      url: P('1921167'),
      credit: "Photo: Pixabay / Pexels",
      alt: "Simple tutorial screen welcoming new players",
    },
  },
  "competitive-mini-games": {
    cover: {
      url: P('1022929'),
      credit: "Photo: Pixabay / Pexels",
      alt: "Scoreboard showing competitive mini-game rankings",
    },
  },
  "cute-cartoon-art-style-games": {
    cover: {
      url: P('325229'),
      credit: "Photo: rawpixel.com / Pexels",
      alt: "Cute cartoon-style characters on a game screen",
    },
  },
  "game-bgm-and-mood": {
    cover: {
      url: P('713149'),
      credit: "Photo: Sound On / Pexels",
      alt: "Headphones resting on a desk beside a game window",
    },
  },
  "visual-design-secrets-popular-games": {
    cover: {
      url: P('196644'),
      credit: "Photo: Negative Space / Pexels",
      alt: "Designer reviewing colorful game UI mockups",
    },
  },
  "animation-details-mini-games": {
    cover: {
      url: P('4556739'),
      credit: "Photo: cottonbro studio / Pexels",
      alt: "Animator sketching character frames for a mini-game",
    },
  },
  "color-psychology-game-scenes": {
    cover: {
      url: P('1024311'),
      credit: "Photo: Pixabay / Pexels",
      alt: "Paint swatches and color blocks for game art direction",
    },
  },
  "sound-effect-design-games": {
    cover: {
      url: P('3771068'),
      credit: "Photo: cottonbro studio / Pexels",
      alt: "Audio mixer panel used for game sound effects",
    },
  },
  "no-download-browser-games-growth-2026": {
    cover: {
      url: P('2882630'),
      credit: "Photo: Pixabay / Pexels",
      alt: "Browser window open to an instant-play game site",
    },
  },
  "casual-games-fragmented-entertainment": {
    cover: {
      url: P('7688335'),
      credit: "Photo: cottonbro studio / Pexels",
      alt: "Multiple screens showing short-form entertainment apps",
    },
  },
  "entertainment-vs-self-discipline-balance": {
    cover: {
      url: P('713046'),
      credit: "Photo: Kampus Production / Pexels",
      alt: "Person balancing work planner and leisure time",
    },
  },
  "future-lightweight-web-games": {
    cover: {
      url: P('577210'),
      credit: "Photo: Pixabay / Pexels",
      alt: "Lightweight web app loading quickly on a laptop",
    },
  },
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
