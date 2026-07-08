/**
 * Generates Editor's Choice game review articles from funme.games /articles/.
 * Run: node scripts/generate-editors-choice-articles.mjs
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.join(__dirname, '..')
const articlesDir = path.join(root, 'data/articles')

/** @type {Array<{ slug: string, title: string, excerpt: string, publishedAt: string, poster: number, sections: Array<{ heading: string, paragraphs: string[] }> }>} */
const EDITORS_CHOICE = [
  {
    slug: 'jusants-vertical-meditation',
    title:
      "Jusant's Vertical Meditation: Why Climbing Becomes the Most Peaceful Adventure",
    excerpt:
      'Grip triggers, rope placement, and wind cues turn a tower climb into the calmest adventure I played last year.',
    publishedAt: '2026-06-06',
    poster: 1,
    sections: [
      {
        heading: 'Rain on the window, rain on the rock',
        paragraphs: [
          `I pressed the left trigger and felt the hold push back through the controller. It was drizzling outside my apartment. On screen, my climber was working up a tower that disappears into cloud, and the wet streaks on the stone looked wrong in all the right ways.`,
          `Jusant does not rush you. No combat. No chatter-heavy plot. You read the wall, manage your grip, and move. That pairing of real weather and fake rock is why I kept coming back after stressful days.`,
        ],
      },
      {
        heading: 'What your hands actually do',
        paragraphs: [
          `You start with bare stone and a coil of rope. Left hand sets finger pressure. Right hand shifts weight. Hold too long and your arms shake. Let go at the wrong moment and you slide.`,
          `The first time my character's arms started trembling from fatigue, I stopped treating Jusant like a platformer. It feels closer to a patience drill: when to commit, when to rest, when to accept that you climbed badly and need to redo the last anchor.`,
        ],
      },
      {
        heading: 'Every floor of the tower feels different',
        paragraphs: [
          `The tower is not one texture copy-pasted upward. Weathered limestone wants fossil holds. Moss sections punish hesitation. Stalactites snap if you grab them hard.`,
          `In a crystal cavern, the walls ping when you move, almost like the structure is answering you. That sounds precious on paper, but in play it helps you slow down and listen instead of mashing inputs.`,
        ],
      },
      {
        heading: 'Rope math and bad anchors',
        paragraphs: [
          `Anchors matter. Place them too close and you burn rope length. Too far apart and a slip leaves you hanging with nothing to catch you.`,
          `I botched a placement on an overhang once and spent five minutes swinging until I found a new foothold. It was tense, then oddly satisfying when I finally stuck the recovery. Jusant makes small mistakes feel costly without turning cruel.`,
        ],
      },
      {
        heading: 'Wind, murals, and the climb after credits',
        paragraphs: [
          `Wind becomes a navigational tool. In fog you read direction to pick a line. In tight chimneys, a breeze hints at hidden routes. Wind Chime Valley is the set piece people mention for a reason: thousands of chimes, and you climb in the gaps between the notes.`,
          `Higher up, plants change and faded murals appear. I found a worn doll at a rest stop, left like someone might return. No cutscene explained it. That silence worked.`,
          `After I finished, I caught myself staring at fire escapes and weeds in sidewalk cracks. The game rewired how I looked at vertical space for about a week. If you want something that calms you without checking out completely, Jusant is worth the climb.`,
        ],
      },
    ],
  },
  {
    slug: 'planet-of-lanas-luminescent-concerto',
    title:
      "Planet of Lana's Luminescent Concerto: How a Living Ink-Wash Painting Narrates an Epic of Home",
    excerpt:
      'Hand-painted sci-fi, a creature companion named Mui, and a story about home that ends in understanding instead of victory laps.',
    publishedAt: '2026-06-05',
    poster: 2,
    sections: [
      {
        heading: 'First contact on an alien meadow',
        paragraphs: [
          `I crouched in tall grass and held out my hand. The white creature with green eyes hesitated, then touched my fingers with something soft and curious. The mountains behind it looked brushed in ink. That first minute sold the whole game.`,
          `Planet of Lana opens like a scroll unrolling. Lana runs through a quiet fishing village rendered in charcoal lines and warm paper tones. Then machines tear the sky open and the rescue trip begins.`,
        ],
      },
      {
        heading: 'Mui is more than a puzzle tool',
        paragraphs: [
          `Your partner Mui looks like a cat-monkey hybrid and behaves like a nervous friend. In poison vine areas, Mui trembles and curls up. On cliff edges, Mui scouts ahead and looks back as if asking, "Still with me?"`,
          `I fell into a trap once. Mui yanked a vine to pull me out. I know it is code. I still felt guilty for putting the little thing at risk.`,
        ],
      },
      {
        heading: 'The world tells the story without speeches',
        paragraphs: [
          `Broken toys in a ruined village say more than a dialogue tree could. Temple murals hint that this planet and the invaders share older ties than the opening suggests.`,
          `The fluorescent forest at night is the scene I remember most. Mushrooms light up under your steps, like stars pooled on the ground. I paused there longer than any puzzle required.`,
        ],
      },
      {
        heading: 'Puzzles that match the art style',
        paragraphs: [
          `You mimic bird songs to steer luminous butterflies. You send Mui through blind spots in patrol paths. You time tides through a flooded ruin. Each mechanic fits the painterly frame instead of fighting it.`,
          `Music does real work too. Piano lines sit under environmental sound. Drums show up when guards close in. String swells arrive for the quiet beats. I once dozed off beside an in-game lake because the audio loop felt that believable.`,
        ],
      },
      {
        heading: 'Home is who stays with you',
        paragraphs: [
          `Late in the story, you learn the invaders are searching for habitat, not conquest for its own sake. The ending leans toward acceptance rather than a hero shot. That choice hit harder than another boss fight would have.`,
          `When I closed the game, I looked at apartment windows across the street and thought about how many of them hold their own small versions of this story. Planet of Lana is gentle about loss, attachment, and who you choose to protect.`,
        ],
      },
    ],
  },
  {
    slug: 'sea-of-stars-pixel-renaissance',
    title:
      "Sea of Stars' Pixel Renaissance: How Modern Tech Revives Classic RPG Soul",
    excerpt:
      'Timing-based combat, visible monsters, and HD lighting prove pixel RPGs can feel fresh without pretending the SNES never happened.',
    publishedAt: '2026-06-04',
    poster: 3,
    sections: [
      {
        heading: 'Sunlight through pixel water',
        paragraphs: [
          `I dove between coral reefs and watched light move across the sprites like it belonged there. For a second I was fifteen again, staring at a CRT. Then a combo prompt snapped me back to the present.`,
          `Sea of Stars borrows the look of 16-bit RPGs and pairs it with modern lighting, timing-based hits, and exploration that respects your time. It is nostalgia with receipts, not a filter slapped on old design.`,
        ],
      },
      {
        heading: 'Turn battles you can actually play',
        paragraphs: [
          `Attacks reward button timing. Blocks reward the same. The two Solstice kids wake on a beach, but combat immediately feels interactive instead of menu-heavy.`,
          `Random encounters are gone. Enemies sit on the map. You can jump past many of them if you want to reach a town faster. That one change removed half the friction I associate with retro JRPG grinding.`,
        ],
      },
      {
        heading: 'Cooking, sailing, and combo skills',
        paragraphs: [
          `Cooking is not a spreadsheet. You flip fish over a campfire and watch grease spit. Small detail, but it keeps the world tactile.`,
          `Link skills ask for quick inputs when both heroes charge up. I nailed a string on a swamp boss and watched a sun beam finish the fight. The payoff felt like teamwork, not a canned cinematic.`,
        ],
      },
      {
        heading: 'A world bigger than the pixel label',
        paragraphs: [
          `Sailing through a cloud sea looks absurd on paper and works in motion. Deep dives with glowing jellyfish feel like moving through a tiny galaxy.`,
          `Side quests matter. One fisherman needed a boat repair. When he finally left port, the reward was not XP. It was a quiet moment that landed anyway.`,
        ],
      },
      {
        heading: 'Why I stopped booting the old emulator',
        paragraphs: [
          `After credits I opened my SNES emulator out of habit, then closed it. Sea of Stars does not replace Chrono Trigger in my head. It reminded me why those games worked: observation, timing, characters who feel like they have errands, not lore dumps.`,
          `If you loved classic JRPGs but hate random fights and padding, this is the rare homage that also moves the form forward.`,
        ],
      },
    ],
  },
  {
    slug: 'venbas-recipe-narratives',
    title:
      "Venba's Recipe Narratives: How a Spoonful of Curry Tastes Like Three Generations of Homesickness",
    excerpt:
      'Stained Tamil recipes, sticky idli pans, and a Toronto kitchen where every dish carries immigration, argument, and love.',
    publishedAt: '2026-06-03',
    poster: 4,
    sections: [
      {
        heading: 'A cookbook you have to decode',
        paragraphs: [
          `The first recipe card I opened was smeared with curry stains. Tamil steps were faded. I traced letters on an in-game tablet while snow fell outside Toronto in real life. My stomach remembered my grandmother stirring pot early in the morning, even though the game kitchen was not mine.`,
          `Venba starts in 1988 Canada. You play a mother holding onto recipes from South India while everything else in her new life feels provisional.`,
        ],
      },
      {
        heading: 'Failure is part of the recipe',
        paragraphs: [
          `This is not a perfect-score cooking sim. Steps are incomplete on purpose. I forgot oil on an idli mold and watched the cakes stick. The husband joked that the crispy scraps tasted like childhood theft from the pot. The game treats mistakes as family humor, not game over screens.`,
        ],
      },
      {
        heading: 'Three generations, one stove',
        paragraphs: [
          `As son Kavin grows up and pushes back on traditional food, restoring recipes becomes argument and apology at once. Biryani asks small choices: spice first or rice first, yogurt or none. Each option nudges the scene toward a different mood.`,
          `By 2016, elderly Venba teaches her granddaughter to make appam with shaking hands. That level hurt in the plain way family scenes can hurt.`,
        ],
      },
      {
        heading: 'Details that sound like real kitchens',
        paragraphs: [
          `Puttu needs careful layering of rice flour and coconut. Dosa needs fermentation timing. Once, too much pepper in rasam made the character cough. I laughed because I have watched that exact cough in my own family kitchen.`,
          `The room changes over decades. Non-stick pans replace old pots, but the worn notebook stays within reach. The game tracks migration through objects without lecturing.`,
        ],
      },
      {
        heading: 'After the game, I went shopping',
        paragraphs: [
          `On the weekend I walked into an Indian grocery and stared at spices I cannot name yet. I bought chai ingredients and tried to follow memory instead of a perfect guide. The smell filled my apartment and felt like a bridge I did not know I needed.`,
          `Venba does not explain immigration with speeches. It cooks through it. If you have ever missed a place while standing in a new one, this game will understand you.`,
        ],
      },
    ],
  },
  {
    slug: 'a-plague-tale-innocence-ode-to-the-swarm',
    title:
      "A Plague Tale: Innocence's Ode to the Swarm: When Horror Becomes the Gentlest Protection",
    excerpt:
      'Amicia and Hugo flee the Inquisition and an ocean of rats. The scary part is real; the heart of the game is sibling duty.',
    publishedAt: '2026-06-02',
    poster: 5,
    sections: [
      {
        heading: 'Two kids, one impossible road',
        paragraphs: [
          `A Plague Tale: Innocence opens with violence adults inflict on children, then never lets you forget who is still in the frame. Amicia is a teenager suddenly responsible for her younger brother Hugo while France burns around them.`,
          `You are not a chosen hero. You are an older sister trying to keep a frightened kid alive while nobles, soldiers, and plague rats close in.`,
        ],
      },
      {
        heading: 'The swarm is a mechanic and a metaphor',
        paragraphs: [
          `The rats are terrifying at first. They pour through cracks like a living flood and strip bones in seconds. Then you learn light, fire, and line of sight the way other games teach cover systems.`,
          `Horror here is not cheap jump scares. It is resource pressure: keep Hugo close, keep torches lit, keep moving before the swarm finds the gap in your plan.`,
        ],
      },
      {
        heading: 'Stealth with a sibling in tow',
        paragraphs: [
          `Amicia can craft slingshot tools and distractions. Hugo's presence limits your options in ways that make sense. You cannot sprint through every encounter because someone small is depending on you.`,
          `The best moments are quiet: hand on shoulder, whispered reassurance, a puzzle solved without another corpse. The game earns those beats because it shows you what failure looks like.`,
        ],
      },
      {
        heading: 'Protection as the actual theme',
        paragraphs: [
          `Marketing leaned on rats and medieval gloom. Playing it feels closer to a protector fantasy with teeth. Amicia's anger and Hugo's vulnerability push the same question from different sides: what will you sacrifice for family when the world offers no good choices?`,
          `If you want horror that respects emotional stakes, Innocence still hits. Just know the opening is rough. The gentleness it finds later lands because the game refuses to pretend the road is safe.`,
        ],
      },
    ],
  },
  {
    slug: 'thank-goodness-youre-here-british-absurdity',
    title:
      'Thank Goodness You\'re Here!\'s British Absurdity: When a Delivery Man Stumbles Into the Town\'s Oddest Corner',
    excerpt:
      'A short, loud comedy about a Yorkshire town where every doorstep hides another ridiculous job for a bewildered delivery worker.',
    publishedAt: '2026-06-01',
    poster: 6,
    sections: [
      {
        heading: 'You are just here to deliver a package',
        paragraphs: [
          `Thank Goodness You're Here! starts with a simple premise and immediately refuses to respect it. You are a delivery worker in a cartoon Yorkshire town where locals treat your arrival like the event of the season.`,
          `The joke lands because the game plays it straight. Everyone speaks with total confidence about tasks that make no sense. You nod along because the animation sells the panic.`,
        ],
      },
      {
        heading: 'British suburb as punchline engine',
        paragraphs: [
          `Shops, gardens, council offices, and pubs all become mini stages for slapstick. Visual gags stack on dialogue gags. The humor is rude, regional, and very specific. If you enjoy shows like The League of Gentlemen, you will feel at home.`,
          `Sessions are short enough for one sitting, but the density of jokes rewards replay if you like background details and overheard lines.`,
        ],
      },
      {
        heading: 'Gameplay is wandering with purpose',
        paragraphs: [
          `Controls are simple. Most of the design is environmental comedy: talk to the right person, trigger the right absurd chain, watch the town embarrass itself.`,
          `It is not a deep RPG. It is a sketch show you walk through. That is the point. The game knows you came for characters like the aggressively helpful neighbor who should not be allowed near tools.`,
        ],
      },
      {
        heading: 'Who should pick it up',
        paragraphs: [
          `Play this if you want laughter without a 40-hour commitment. Skip it if you need combat or branching morality systems.`,
          `Thank Goodness You're Here! is best with a friend in the room so you can quote the worst lines afterward. It is messy, loud, and oddly comforting: sometimes the world is ridiculous, and you are still required to finish the delivery.`,
        ],
      },
    ],
  },
]

function slugifyHeading(heading) {
  return heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

function articleFileBody(entry) {
  const sectionsJson = entry.sections
    .map((section) => {
      const paras = section.paragraphs.map((p) => `        \`${p.replace(/`/g, '\\`')}\`,`).join('\n')
      return `    {
      heading: '${section.heading.replace(/'/g, "\\'")}',
      paragraphs: [
${paras}
      ],
    }`
    })
    .join(',\n')

  return `import { ARTICLE_AUTHOR, ARTICLE_EDITORIAL_NOTE } from './shared.js'

export default {
  slug: '${entry.slug}',
  title: '${entry.title.replace(/'/g, "\\'")}',
  excerpt:
    '${entry.excerpt.replace(/'/g, "\\'")}',
  author: ARTICLE_AUTHOR,
  publishedAt: '${entry.publishedAt}',
  updatedAt: '${entry.publishedAt}',
  featured: true,
  sections: [
${sectionsJson},
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE,
}
`
}

function patchIndex() {
  const indexPath = path.join(articlesDir, 'index.js')
  let src = fs.readFileSync(indexPath, 'utf8')

  const importLines = EDITORS_CHOICE.map(
    (e) => `import ${toImportName(e.slug)} from './${e.slug}.js'`
  )
  const arrayEntries = EDITORS_CHOICE.map((e) => `  ${toImportName(e.slug)},`)

  if (src.includes('jusants-vertical-meditation')) {
    console.log('index.js already includes editors choice imports')
    return
  }

  src = importLines.join('\n') + '\n' + src
  src = src.replace(
    'const articles = [',
    `const articles = [\n${arrayEntries.join('\n')},`
  )
  fs.writeFileSync(indexPath, src)
}

function toImportName(slug) {
  return slug
    .split('-')
    .map((part, i) => (i === 0 ? part : part[0].toUpperCase() + part.slice(1)))
    .join('')
}

function patchCategories() {
  const catPath = path.join(articlesDir, 'categories.js')
  let src = fs.readFileSync(catPath, 'utf8')
  const additions = EDITORS_CHOICE.map(
    (e) => `  '${e.slug}': 'reviews',`
  ).join('\n')

  if (src.includes("'jusants-vertical-meditation'")) {
    console.log('categories.js already patched')
    return
  }

  src = src.replace(
    "'html5-game-prelaunch-testing': 'guides',",
    `'html5-game-prelaunch-testing': 'guides',\n${additions}`
  )
  fs.writeFileSync(catPath, src)
}

function patchMedia() {
  const mediaPath = path.join(articlesDir, 'media.js')
  let src = fs.readFileSync(mediaPath, 'utf8')
  if (src.includes('jusants-vertical-meditation')) {
    console.log('media.js already patched')
    return
  }

  const blocks = EDITORS_CHOICE.map((e) => {
    const alt = e.title.replace(/"/g, '\\"')
    return `  "${e.slug}": {
    cover: {
      url: "/images/articles/poster${e.poster}.png",
      credit: "Funme Games",
      alt: "${alt}",
    },
  },`
  }).join('\n')

  src = src.replace(
    'export const ARTICLE_MEDIA = {',
    `export const ARTICLE_MEDIA = {\n${blocks}`
  )
  fs.writeFileSync(mediaPath, src)
}

function unfeatureArttopic() {
  const slugs = [
    'lightweight-casual-puzzle-html5-games',
    'five-minute-break-browser-games',
    'html5-vs-native-app-storage',
    'instant-play-comeback-2025',
    'lightweight-html5-boom-2025',
    'no-code-html5-game-tools',
  ]
  for (const slug of slugs) {
    const filePath = path.join(articlesDir, `${slug}.js`)
    if (!fs.existsSync(filePath)) continue
    let src = fs.readFileSync(filePath, 'utf8')
    src = src.replace('featured: true,', 'featured: false,')
    fs.writeFileSync(filePath, src)
  }
}

for (const entry of EDITORS_CHOICE) {
  const outPath = path.join(articlesDir, `${entry.slug}.js`)
  fs.writeFileSync(outPath, articleFileBody(entry))
  console.log('Wrote', entry.slug)
}

patchIndex()
patchCategories()
patchMedia()
unfeatureArttopic()
console.log('Done. Editor\'s Choice articles:', EDITORS_CHOICE.length)
