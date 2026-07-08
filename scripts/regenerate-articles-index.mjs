/**
 * Regenerate data/articles/index.js from article module files.
 * Keeps Node scripts (sitemap, prerender-routes) working without Vite.
 */
import fs from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'
import { isArticleSourceFile, listArticleSlugs } from './lib/articles-codegen.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.join(__dirname, '..')
const ARTICLES_DIR = path.join(ROOT, 'data', 'articles')
const INDEX_FILE = path.join(ARTICLES_DIR, 'index.js')

function slugToImportName(slug) {
  const camel = slug.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase())
  return camel.replace(/^(\d)/, '_$1')
}

export async function regenerateArticlesIndex() {
  const slugs = await listArticleSlugs(ARTICLES_DIR)
  const imports = slugs
    .map((slug) => `import ${slugToImportName(slug)} from './${slug}.js'`)
    .join('\n')
  const array = slugs.map((slug) => `  ${slugToImportName(slug)},`).join('\n')

  const source = `${imports}

import { applyArticleMedia } from './media.js'
import { getArticleCategoryId } from './categories.js'

const articles = [
${array}
]

/** @type {import('./types').Article[]} */
export default articles.filter(Boolean).map((article) => {
  const enriched = applyArticleMedia(article)
  return {
    ...enriched,
    category: enriched.category || getArticleCategoryId(enriched.slug),
  }
})
`

  await fs.writeFile(INDEX_FILE, source, 'utf8')
  return slugs.length
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)

if (isMain) {
  regenerateArticlesIndex()
    .then((n) => console.log(`Regenerated index.js (${n} articles)`))
    .catch((err) => {
      console.error(err)
      process.exit(1)
    })
}
