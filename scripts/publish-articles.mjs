#!/usr/bin/env node
/**
 * Content-only publish: sync JSON drafts (optional) → sitemap → SSR rebuild → prerender articles.
 *
 * Typical workflow (many sites, content updates only):
 *   npm run build                    # once when Vue/UI/game shell changes
 *   npm run publish:articles         # new article: sync JSON + refresh SEO HTML
 *
 * Options:
 *   --sync        Run sync-articles-from-json first (default when invoked via npm run publish:articles)
 *   --full-build  Also rebuild client JS/CSS (slow; needed for in-browser article list without refresh)
 */
import { spawn } from 'node:child_process'
import fs from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.join(__dirname, '..')

const args = new Set(process.argv.slice(2))
const runSync = args.has('--sync')
const fullBuild = args.has('--full-build')

function run(cmd, cmdArgs, env = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(cmd, cmdArgs, {
      cwd: ROOT,
      stdio: 'inherit',
      env: { ...process.env, ...env },
    })
    child.on('close', (code) => (code === 0 ? resolve() : reject(new Error(`${cmd} exited ${code}`))))
  })
}

async function main() {
  if (runSync) {
    await run('node', ['scripts/sync-articles-from-json.mjs'])
  }

  const distIndex = path.join(ROOT, 'dist', 'index.html')
  try {
    await fs.access(distIndex)
  } catch {
    console.error(
      'dist/index.html missing. Run once:\n  npm run build\nThen publish:articles for content-only updates.',
    )
    process.exit(1)
  }

  if (fullBuild) {
    await run('npm', ['run', 'build:client'])
  }

  // SSR bundle embeds article modules — must rebuild after data/articles changes.
  await run('npm', ['run', 'build:ssr'])
  await run('npm', ['run', 'generate:sitemap'])
  await run('node', ['scripts/prerender.mjs', '--only=content'])

  console.log('\nContent publish complete.')
  if (!fullBuild) {
    console.log(
      'Note: SEO HTML is fresh. For SPA article lists in an open tab, run publish:articles with --full-build occasionally.',
    )
  }
  console.log('Deploy dist/articles/, dist/games/, dist/sitemap.xml, dist/index.html (+ dist/assets if --full-build).')
}

main().catch((err) => {
  console.error(err.message || err)
  process.exit(1)
})
