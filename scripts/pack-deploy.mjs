/**
 * Package dist/ for static hosting upload (Aliyun OSS / ECS).
 * Copies dist → release/staging, strips build-only paths, writes one .tar.gz.
 *
 * Usage:
 *   npm run build && npm run pack:deploy
 *   PACK_STRIP_GAME_ICONS=0 npm run pack:deploy
 */
import fs from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'
import { execSync } from 'node:child_process'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.join(__dirname, '..')
const DIST = path.join(ROOT, 'dist')
const RELEASE = path.join(ROOT, 'release')
const STAGING = path.join(RELEASE, 'staging')

const KEEP_TOP_DIRS = new Set([
  'about',
  'articles',
  'assets',
  'fonts',
  'games',
  'images',
  'privacy',
  'terms',
])

function isGameSlugDir(name) {
  if (name.startsWith('_') || name.startsWith('.')) return false
  if (KEEP_TOP_DIRS.has(name)) return false
  if (name === 'server') return false
  return true
}

async function rmSafe(target) {
  try {
    await fs.rm(target, { recursive: true, force: true })
    return true
  } catch {
    return false
  }
}

async function countFiles(dir) {
  let n = 0
  const walk = async (d) => {
    const entries = await fs.readdir(d, { withFileTypes: true })
    for (const e of entries) {
      const p = path.join(d, e.name)
      if (e.isDirectory()) await walk(p)
      else n += 1
    }
  }
  await walk(dir)
  return n
}

async function dirSizeBytes(dir) {
  let total = 0
  const walk = async (d) => {
    const entries = await fs.readdir(d, { withFileTypes: true })
    for (const e of entries) {
      const p = path.join(d, e.name)
      if (e.isDirectory()) await walk(p)
      else total += (await fs.stat(p)).size
    }
  }
  await walk(dir)
  return total
}

async function main() {
  try {
    await fs.access(DIST)
  } catch {
    console.error('dist/ not found. Run: npm run build')
    process.exit(1)
  }

  const stripIcons = process.env.PACK_STRIP_GAME_ICONS !== '0'

  await rmSafe(STAGING)
  await fs.mkdir(RELEASE, { recursive: true })
  execSync(`cp -R "${DIST}/." "${STAGING}/"`, { stdio: 'inherit' })

  if (await rmSafe(path.join(STAGING, 'server'))) {
    console.log('Excluded dist/server (SSR bundle, build-only)')
  }

  if (stripIcons) {
    const top = await fs.readdir(STAGING, { withFileTypes: true })
    let removed = 0
    for (const e of top) {
      if (!e.isDirectory() || !isGameSlugDir(e.name)) continue
      if (await rmSafe(path.join(STAGING, e.name))) removed += 1
    }
    if (removed) {
      console.log(`Excluded ${removed} local game-icon folders (production uses CDN)`)
    }
  }

  console.log('Running deploy verification on release/staging…')
  execSync('node scripts/verify-deploy.mjs --staging', {
    cwd: ROOT,
    stdio: 'inherit',
  })

  const fileCount = await countFiles(STAGING)
  const bytes = await dirSizeBytes(STAGING)
  console.log(`Deploy package: ${fileCount} files, ${(bytes / 1024 / 1024).toFixed(1)} MB`)

  const stamp = new Date().toISOString().slice(0, 16).replace(/[-:T]/g, '')
  const tgz = path.join(RELEASE, `site-${stamp}.tar.gz`)
  execSync(`tar -czf "${tgz}" -C "${STAGING}" .`, { stdio: 'inherit' })
  const { size: arcSize } = await fs.stat(tgz)

  console.log(`\nCreated: ${path.relative(ROOT, tgz)} (${(arcSize / 1024 / 1024).toFixed(1)} MB)`)
  console.log('\nAliyun:')
  console.log('  • OSS 控制台：上传此 .tar.gz → 解压到 Bucket 网站根目录')
  console.log('  • ECS：scp release/site-*.tar.gz user@host:/tmp/')
  console.log('         ssh user@host "mkdir -p /var/www/site && tar -xzf /tmp/site-*.tar.gz -C /var/www/site"')
  console.log('  • 增量更新：安装 ossutil 后 ossutil cp -r release/staging/ oss://bucket/ --update')
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
