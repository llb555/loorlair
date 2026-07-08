/**
 * Sync route table for SSR prerender (no async route components).
 */
import { findGameByPath } from '@/utils/games.js'
import LegalPage from '@/views/LegalPage.vue'
import ArticleList from '@/views/ArticleList.vue'
import ArticleDetail from '@/views/ArticleDetail.vue'
import GamePlay from '@/views/GamePlay.vue'
import GamesHome from '@/views/GamesHome.vue'
import NotFound from '@/views/NotFound.vue'

export const prerenderRoutes = [
  { path: '/games', name: 'games-home', component: GamesHome },
  {
    path: '/games/category/:type',
    name: 'games-category',
    component: GamesHome,
    props: (route) => ({ category: route.params.type }),
  },
  { path: '/articles', name: 'article-list', component: ArticleList },
  {
    path: '/articles/:slug',
    name: 'article-detail',
    component: ArticleDetail,
    props: true,
  },
  {
    path: '/games/play/:path',
    name: 'game-play',
    component: GamePlay,
    props: true,
    beforeEnter(to) {
      if (!findGameByPath(to.params.path)) {
        return { name: 'not-found', replace: true }
      }
      return true
    },
  },
  {
    path: '/about',
    name: 'about',
    component: LegalPage,
    props: { pageKey: 'about' },
  },
  {
    path: '/privacy',
    name: 'privacy',
    component: LegalPage,
    props: { pageKey: 'privacy' },
  },
  {
    path: '/terms',
    name: 'terms',
    component: LegalPage,
    props: { pageKey: 'terms' },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: NotFound,
  },
]
