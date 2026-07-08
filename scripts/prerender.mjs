/**
 * Pre-render SEO-critical routes after `vite build` + SSR bundle.
 * Writes dist/<route>/index.html with rendered #app HTML and per-route meta tags.
 */
import fs from 'fs/promises'
import path from 'path'
import { fileURLToPath, pathToFileURL } from 'url'
import { collectPrerenderPaths } from './prerender-routes.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.join(__dirname, '..')
const DIST = path.join(ROOT, 'dist')
const SERVER_ENTRY = path.join(DIST, 'server', 'entry-server.js')
const TEMPLATE_PATH = path.join(DIST, 'index.html')

const HEAD_PLACEHOLDER = '<!--app-head-->'
const APP_HTML_PLACEHOLDER = '<!--app-html-->'
/** Remove full boot fallback block (non-greedy </div> would stop at first nested div). */
const BOOT_FALLBACK_RE = /<div id="boot-fallback"[\s\S]*?\n    <style>/

function routeToHtmlFile(routePath) {
  const clean = routePath.split('?')[0].replace(/\/$/, '') || ''
  if (!clean) return path.join(DIST, 'index.html')
  return path.join(DIST, clean, 'index.html')
}

function injectTemplate(template, { head, html }) {
  if (!template.includes(HEAD_PLACEHOLDER)) {
    throw new Error('dist/index.html missing <!--app-head--> placeholder')
  }
  if (!template.includes(APP_HTML_PLACEHOLDER)) {
    throw new Error('dist/index.html missing <!--app-html--> placeholder')
  }
  const withHead = template.replace(HEAD_PLACEHOLDER, head)
  return withHead
    .replace(APP_HTML_PLACEHOLDER, html)
    .replace(BOOT_FALLBACK_RE, '    <style>')
}

async function main() {
  const siteUrl = (process.env.VITE_SITE_URL || 'https://loot-lair.com').replace(/\/$/, '')
  process.env.VITE_SITE_URL = siteUrl

  const template = await fs.readFile(TEMPLATE_PATH, 'utf8')
  const { render } = await import(pathToFileURL(SERVER_ENTRY).href)
  const routes = collectPrerenderPaths()

  console.log(`Pre-rendering ${routes.length} routes (site: ${siteUrl})…`)

  let ok = 0
  let fail = 0

  for (const routePath of routes) {
    try {
      const { html, head } = await render(routePath)
      const outFile = routeToHtmlFile(routePath)
      await fs.mkdir(path.dirname(outFile), { recursive: true })
      const pageHtml = injectTemplate(template, { head, html })
      await fs.writeFile(outFile, pageHtml, 'utf8')
      if (routePath === '/games') {
        await fs.writeFile(path.join(DIST, 'index.html'), pageHtml, 'utf8')
      }
      ok += 1
      if (ok <= 5 || ok % 25 === 0) {
        console.log(`  ✓ ${routePath}`)
      }
    } catch (err) {
      fail += 1
      console.error(`  ✗ ${routePath}`, err?.message || err)
    }
  }

  console.log(`Pre-render done: ${ok} ok, ${fail} failed`)
  if (fail > 0) process.exit(1)

  // Ensure SEO files at dist root (Vite copies public/ earlier; refresh after prerender).
  for (const name of ['sitemap.xml', 'robots.txt', '_headers', '_redirects']) {
    const src = path.join(ROOT, 'public', name)
    const dest = path.join(DIST, name)
    try {
      await fs.copyFile(src, dest)
    } catch {
      /* optional file */
    }
  }
  console.log('Synced sitemap.xml, robots.txt → dist/')
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
