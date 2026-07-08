import { createSSRApp } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { createMemoryHistory, createRouter } from 'vue-router'
import App from './App.vue'
import { prerenderRoutes } from './router/prerenderRoutes.js'
import { seoForRoute, renderSeoHead } from './utils/seo.js'
import { finishBoot } from './utils/routeLoading.js'
import { routeLoading } from './utils/routeLoading.js'

/**
 * Render one URL to HTML + head tags for static prerender.
 * @param {string} url Path + query, e.g. "/about" or "/games/play/ttt"
 */
export async function render(url) {
  const app = createSSRApp(App)
  const router = createRouter({
    history: createMemoryHistory(),
    routes: prerenderRoutes,
    scrollBehavior: () => ({ top: 0 }),
  })

  app.use(router)

  await router.push(url)
  await router.isReady()

  routeLoading.value = false
  finishBoot()

  const route = router.currentRoute.value
  const head = renderSeoHead(seoForRoute(route))
  const html = await renderToString(app)

  return { html, head }
}
