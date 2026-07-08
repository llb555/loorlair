#!/usr/bin/env node
/**
 * Daily article pipeline — reusable across portal repos.
 *
 * Run from ANY site root (or pass --root=/path/to/site):
 *
 *   # Step 1: generate today's writing brief (for Cursor + humanizer skill)
 *   node scripts/article-pipeline/daily-article.mjs brief
 *
 *   # Step 2: after humanized JSON is saved to content/articles/queue/{slug}.json
 *   node scripts/article-pipeline/daily-article.mjs register --slug=my-article-slug
 *
 *   # Optional: auto humanize + cover via API keys
 *   ANTHROPIC_API_KEY=... PEXELS_API_KEY=... node scripts/article-pipeline/daily-article.mjs auto
 *
 * Env:
 *   PEXELS_API_KEY     — auto cover search (family-safe queries)
 *   ANTHROPIC_API_KEY  — auto humanizer (loads ~/.claude/skills/humanizer/SKILL.md)
 */
import fs from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'
import { spawn } from 'node:child_process'
import { discoverPortal } from './lib/portal-context.mjs'
import { pickDailyTopic } from './lib/topic-rotation.mjs'
import { sampleGameNames } from './lib/games-sample.mjs'
import { loadUsedMediaIds } from './lib/used-media.mjs'
import { pickCoverPhoto } from './lib/cover-pexels.mjs'
import { humanizeArticle } from './lib/humanizer-cli.mjs'
import { registerArticle } from './lib/register-article.mjs'
import { validateArticleDates } from '../lib/article-dates.mjs'
import { validateArticleSafety } from './lib/safety.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

function parseArgs(argv) {
  const out = { command: argv[0] || 'brief', slug: '', root: '', publish: false }
  for (const arg of argv.slice(1)) {
    if (arg.startsWith('--slug=')) out.slug = arg.slice(7)
    else if (arg.startsWith('--root=')) out.root = arg.slice(7)
    else if (arg === '--publish') out.publish = true
  }
  return out
}

function runNpm(projectRoot, script) {
  return new Promise((resolve, reject) => {
    const child = spawn('npm', ['run', script], {
      cwd: projectRoot,
      stdio: 'inherit',
      env: process.env,
    })
    child.on('close', (code) =>
      code === 0 ? resolve() : reject(new Error(`npm run ${script} failed`)),
    )
  })
}

async function writeBrief(portal, topic, games, usedMedia) {
  await fs.mkdir(portal.contentQueueDir, { recursive: true })
  const brief = {
    generatedAt: new Date().toISOString(),
    siteName: portal.siteName,
    siteDomain: portal.siteDomain,
    guideCtaHeading: portal.guideCtaHeading,
    topic,
    sampleGames: games,
    usedPhotoIdCount: usedMedia.all.size,
    instructions: [
      'Write a unique article (not a template swap).',
      'Cite only game names from sampleGames when mentioning catalog titles.',
      'Run humanizer skill on full draft before register.',
      'One family-safe cover (Pexels/Unsplash); photo ID must not be in usedPhotoIdCount list.',
      'No gore, violence, porn, weapons, gambling, or shock imagery in text or images.',
      `publishedAt and updatedAt must be ${topic.date} (no future dates; not more than 400 days in the past).`,
      `Save humanized JSON to content/articles/queue/${topic.slug}.json`,
      `Then: node scripts/article-pipeline/daily-article.mjs register --slug=${topic.slug}`,
    ],
  }

  const briefPath = path.join(portal.contentQueueDir, `${topic.date}-brief.json`)
  const promptPath = path.join(portal.contentQueueDir, `${topic.date}-agent-prompt.md`)

  await fs.writeFile(briefPath, JSON.stringify(brief, null, 2), 'utf8')

  const prompt = `# Daily article brief — ${topic.date}

Site: **${portal.siteName}** (${portal.siteDomain})
Category: **${topic.category}**
Slug: \`${topic.slug}\`
Title hint: ${topic.titleHint}
${topic.angle ? `Angle: ${topic.angle}` : ''}

## Sample games (use real names only from this list)
${games.map((g) => `- ${g}`).join('\n')}

## Requirements
1. Write complete article JSON (see content/articles/example.article.json).
2. **Humanize** with \`npx openskills read humanizer\` — mandatory.
3. One **unique** Pexels/Unsplash cover; verify URL returns 200.
4. Family-safe only — no blood, violence, porn, weapons-focused imagery.
5. Excerpt ≤ 160 characters.
6. Set \`publishedAt\` and \`updatedAt\` to **${topic.date}** (no future dates).
7. Include closing CTA: "${portal.guideCtaHeading}" mentioning ${portal.siteDomain}.

## Output
Save to: \`content/articles/queue/${topic.slug}.json\`

Then register:
\`\`\`bash
node scripts/article-pipeline/daily-article.mjs register --slug=${topic.slug}
\`\`\`
`

  await fs.writeFile(promptPath, prompt, 'utf8')
  return { briefPath, promptPath }
}

async function loadQueueArticle(portal, slug) {
  const queuePath = path.join(portal.contentQueueDir, `${slug}.json`)
  const altPath = path.join(portal.projectRoot, 'content/articles', `${slug}.json`)
  for (const p of [queuePath, altPath]) {
    try {
      return JSON.parse(await fs.readFile(p, 'utf8'))
    } catch {
      /* try next */
    }
  }
  throw new Error(`No draft found for slug "${slug}" in content/articles/queue/`)
}

async function cmdBrief(portal) {
  const topic = await pickDailyTopic(portal)
  const games = await sampleGameNames(portal.gamesCatalog, 10)
  const usedMedia = await loadUsedMediaIds(portal.mediaFile)
  const { briefPath, promptPath } = await writeBrief(portal, topic, games, usedMedia)

  console.log(`Brief:  ${briefPath}`)
  console.log(`Prompt: ${promptPath}`)
  console.log(`Topic:  [${topic.category}] ${topic.slug}`)
  console.log('\nNext: open the prompt in Cursor, write + humanize, save JSON, then register.')
}

async function cmdRegister(portal, slug, publish) {
  const article = await loadQueueArticle(portal, slug)
  const result = await registerArticle(portal, article)
  console.log(`Registered: ${result.slug}`)

  if (publish) {
    const script = portal.npm.publishArticles || portal.npm.publishArticlesFast
    if (script) {
      await runNpm(portal.projectRoot, script)
      console.log(`Published via npm run ${script}`)
    } else {
      console.warn('No publish:articles script — run npm run build manually.')
    }
  }
}

async function cmdAuto(portal, publish) {
  const topic = await pickDailyTopic(portal)
  const games = await sampleGameNames(portal.gamesCatalog, 8)
  const usedMedia = await loadUsedMediaIds(portal.mediaFile)

  let article = {
    slug: topic.slug,
    title: topic.titleHint,
    excerpt: `Practical ${topic.category} notes for ${portal.siteName} players.`,
    author: portal.siteEditorialTeam || `${portal.siteName} Editorial Team`,
    publishedAt: topic.date,
    updatedAt: topic.date,
    featured: topic.featured,
    category: topic.category,
    sections: [
      {
        heading: 'Why this matters now',
        paragraphs: [
          `Free browser games on ${portal.siteDomain} work best when you know what to open before a break disappears.`,
          `This ${topic.category} note focuses on ${topic.angle || 'practical play'} without installs or account walls.`,
        ],
      },
      {
        heading: 'Games worth trying first',
        paragraphs: [
          `Start with ${games.slice(0, 3).join(', ')} if they are in the catalog.`,
          `Each loads in the browser and suits short sessions on shared devices.`,
        ],
      },
      {
        heading: portal.guideCtaHeading,
        paragraphs: [
          `Browse the catalog on ${portal.siteDomain}, pick one title, and play a single round before bookmarking.`,
        ],
      },
    ],
    editorialNote: `Articles on ${portal.siteName} are written by our editorial team for entertainment and general education.`,
  }

  const cover = await pickCoverPhoto({ category: topic.category, usedMedia })
  if (!cover) throw new Error('Could not pick cover — set PEXELS_API_KEY or add cover manually')
  article.cover = { url: cover.url, credit: cover.credit, alt: cover.alt }

  const { article: humanized, humanized: didHumanize } = await humanizeArticle(article)
  article = humanized
  console.log(didHumanize ? 'Humanized via API' : 'Skipped API humanize — review draft manually')

  const safety = validateArticleSafety(article)
  if (!safety.ok) throw new Error(`Safety failed: ${safety.hits.join(', ')}`)

  const dates = validateArticleDates(article)
  if (!dates.ok) throw new Error(`Date check failed: ${dates.errors.join('; ')}`)

  const queuePath = path.join(portal.contentQueueDir, `${article.slug}.json`)
  await fs.mkdir(portal.contentQueueDir, { recursive: true })
  await fs.writeFile(queuePath, JSON.stringify(article, null, 2), 'utf8')

  await cmdRegister(portal, article.slug, publish)
}

async function main() {
  const args = parseArgs(process.argv.slice(2))
  const projectRoot = args.root ? path.resolve(args.root) : process.cwd()
  const portal = await discoverPortal(projectRoot)

  switch (args.command) {
    case 'brief':
      await cmdBrief(portal)
      break
    case 'register':
      if (!args.slug) throw new Error('--slug=required')
      await cmdRegister(portal, args.slug, args.publish)
      break
    case 'auto':
      await cmdAuto(portal, args.publish)
      break
    default:
      console.error(`Unknown command: ${args.command}\nUse: brief | register | auto`)
      process.exit(1)
  }
}

main().catch((err) => {
  console.error(err.message || err)
  process.exit(1)
})
