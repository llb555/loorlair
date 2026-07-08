import fs from 'fs/promises'
import path from 'path'

const CONFIG_FILE = 'articles.portal.json'

const MODULAR_DEFAULTS = {
  layout: 'modular-js',
  articlesDir: 'data/articles',
  articlesEntry: 'data/articles.js',
  articlesIndex: 'data/articles/index.js',
  categoriesFile: 'data/articles/categories.js',
  mediaFile: 'data/articles/media.js',
  gamesCatalog: 'data/games.js',
  siteConfig: 'src/config/site.js',
  articleRoutePrefix: '/articles',
  contentQueueDir: 'content/articles/queue',
  guideCtaHeading: 'Try it on {siteName} today',
}

async function exists(root, rel) {
  try {
    await fs.access(path.join(root, rel))
    return true
  } catch {
    return false
  }
}

async function readJson(root, rel) {
  try {
    return JSON.parse(await fs.readFile(path.join(root, rel), 'utf8'))
  } catch {
    return null
  }
}

async function parseSiteFromFile(root, rel) {
  try {
    const text = await fs.readFile(path.join(root, rel), 'utf8')
    return {
      siteName: text.match(/export const SITE_NAME = ['"]([^'"]+)['"]/)?.[1] || null,
      siteDomain: text.match(/export const SITE_DOMAIN = ['"]([^'"]+)['"]/)?.[1] || null,
      siteEditorialTeam:
        text.match(/export const SITE_EDITORIAL_TEAM = ['"]([^'"]+)['"]/)?.[1] || null,
    }
  } catch {
    return {}
  }
}

/**
 * @param {string} [projectRoot] defaults to cwd
 */
export async function discoverPortal(projectRoot = process.cwd()) {
  const root = path.resolve(projectRoot)
  let cfg = (await readJson(root, CONFIG_FILE)) || {}

  if (!cfg.articlesDir) {
    if (await exists(root, 'data/articles/index.js')) {
      cfg = { ...MODULAR_DEFAULTS, ...cfg, layout: 'modular-js' }
    } else if (await exists(root, 'data/articles.js')) {
      cfg = { ...cfg, layout: 'flat-js', articlesDir: 'data/articles', articlesEntry: 'data/articles.js' }
    } else {
      throw new Error(
        `Cannot detect article layout in ${root}. Add articles.portal.json (see portal.config.example.json).`,
      )
    }
  } else {
    cfg = { ...MODULAR_DEFAULTS, ...cfg }
  }

  const site = await parseSiteFromFile(root, cfg.siteConfig || 'src/config/site.js')
  const pkg = (await readJson(root, 'package.json')) || {}
  const scripts = pkg.scripts || {}

  const siteName = cfg.siteName || site.siteName || 'Games Portal'
  const guideCtaHeading = (cfg.guideCtaHeading || MODULAR_DEFAULTS.guideCtaHeading).replace(
    '{siteName}',
    siteName,
  )

  return {
    projectRoot: root,
    layout: cfg.layout,
    siteName,
    siteDomain: cfg.siteDomain || site.siteDomain,
    siteEditorialTeam: site.siteEditorialTeam,
    articlesDir: path.join(root, cfg.articlesDir),
    articlesIndex: path.join(root, cfg.articlesIndex || `${cfg.articlesDir}/index.js`),
    categoriesFile: path.join(root, cfg.categoriesFile || `${cfg.articlesDir}/categories.js`),
    mediaFile: path.join(root, cfg.mediaFile || `${cfg.articlesDir}/media.js`),
    gamesCatalog: path.join(root, cfg.gamesCatalog || 'data/games.js'),
    contentQueueDir: path.join(root, cfg.contentQueueDir || 'content/articles/queue'),
    articleRoutePrefix: cfg.articleRoutePrefix || '/articles',
    guideCtaHeading,
    topicSeedsFile: cfg.topicSeedsFile
      ? path.join(root, cfg.topicSeedsFile)
      : null,
    npm: {
      sitemap: scripts['generate:sitemap'] ? 'generate:sitemap' : null,
      publishArticles: scripts['publish:articles'] ? 'publish:articles' : null,
      publishArticlesFast: scripts['publish:articles:fast'] ? 'publish:articles:fast' : null,
      build: scripts.build ? 'build' : null,
      regenerateIndex: scripts['regenerate:articles-index'] ? 'regenerate:articles-index' : null,
    },
  }
}
