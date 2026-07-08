#!/usr/bin/env node
/**
 * Run daily-article.mjs across multiple portal sites.
 *
 * Config: sites.manifest.json at repo root (see sites.manifest.example.json)
 *
 *   node scripts/article-pipeline/daily-article-batch.mjs brief
 *   node scripts/article-pipeline/daily-article-batch.mjs register --slug=... --publish
 */
import fs from 'fs/promises'
import path from 'path'
import { spawn } from 'node:child_process'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DAILY_SCRIPT = path.join(__dirname, 'daily-article.mjs')

function runNode(args, cwd, env) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [DAILY_SCRIPT, ...args], {
      cwd,
      stdio: 'inherit',
      env: { ...process.env, ...env },
    })
    child.on('close', (code) =>
      code === 0 ? resolve() : reject(new Error(`failed in ${cwd}`)),
    )
  })
}

async function main() {
  const manifestPath = path.join(process.cwd(), 'sites.manifest.json')
  const manifest = JSON.parse(await fs.readFile(manifestPath, 'utf8'))
  const command = process.argv[2] || 'brief'
  const passthrough = process.argv.slice(3)

  const failures = []
  for (const site of manifest.sites || []) {
    const siteRoot = path.resolve(site.path)
    const env = site.env || {}
    console.log(`\n═══ ${site.name || siteRoot} ═══`)
    try {
      await runNode([command, ...passthrough], siteRoot, env)
    } catch (e) {
      failures.push({ name: site.name || siteRoot, error: e.message })
    }
  }

  if (failures.length) {
    console.error('\nFailures:')
    for (const f of failures) console.error(`  ${f.name}: ${f.error}`)
    process.exit(1)
  }
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
