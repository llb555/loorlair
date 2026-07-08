import { nextTick } from 'vue'
import { createRouter, createWebHistory, START_LOCATION } from 'vue-router'
import { findGameByPath } from '@/utils/games.js'
import {
  saveScrollPosition,
  clearScrollPosition,
  scrollPositionForRestore,
  readCurrentScrollPosition,
  isGamesListRoute,
  isGamesListLeaveTarget,
  isReturningToGamesList,
} from '@/utils/scrollCache.js'
import { resetBodyScrollLock } from '@/utils/scrollLock.js'
import { applyRouteSeo } from '@/utils/seo.js'
import { scheduleRouteSkeleton, clearRouteSkeleton } from '@/utils/routeLoading.js'

const GamesHome = () => import('@/views/GamesHome.vue')
const GamesSearch = () => import('@/views/GamesSearch.vue')
const GamePlay = () => import('@/views/GamePlay.vue')
const LegalPage = () => import('@/views/LegalPage.vue')
const ArticleList = () => import('@/views/ArticleList.vue')
const ArticleDetail = () => import('@/views/ArticleDetail.vue')
const NotFound = () => import('@/views/NotFound.vue')

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/games' },
    { path: '/articles', name: 'article-list', component: ArticleList },
    {
      path: '/articles/:slug',
      name: 'article-detail',
      component: ArticleDetail,
      props: true,
    },
    { path: '/games', name: 'games-home', component: GamesHome },
    {
      path: '/games/search',
      name: 'games-search',
      component: GamesSearch,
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
      path: '/games/category/:type',
      name: 'games-category',
      component: GamesHome,
      props: (route) => ({ category: route.params.type }),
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
  ],
  scrollBehavior(to, from, savedPosition) {
    if (from === START_LOCATION) {
      if (to.hash) {
        return { el: to.hash, top: 0, behavior: 'smooth' }
      }
      return { top: 0 }
    }

    if (savedPosition) {
      return savedPosition
    }

    if (isReturningToGamesList(from.name, to.name)) {
      const cached = scrollPositionForRestore(to.fullPath)
      if (!cached) return { left: 0, top: 0 }
      return new Promise((resolve) => {
        nextTick(() => {
          requestAnimationFrame(() => {
            resolve(cached)
          })
        })
      })
    }

    if (to.name === 'games-category') {
      return { top: 0 }
    }

    if (to.name === 'game-play') {
      return { top: 0, left: 0 }
    }

    if (to.hash) {
      return { el: to.hash, top: 0, behavior: 'smooth' }
    }

    return { top: 0 }
  },
})

router.beforeEach((to, from, next) => {
  scheduleRouteSkeleton(to)

  if (isGamesListRoute(from) && isGamesListLeaveTarget(to.name)) {
    saveScrollPosition(from.fullPath, readCurrentScrollPosition())
  }

  if (to.name === 'game-play') {
    resetBodyScrollLock()
  }

  if (to.name === 'games-category' && from.name !== 'game-play') {
    clearScrollPosition(to.fullPath)
  }

  if (from.name === 'games-category' && to.name !== 'game-play') {
    clearScrollPosition(from.fullPath)
  }

  next()
})

router.afterEach((to) => {
  clearRouteSkeleton()
  applyRouteSeo(to)
})

router.onError(() => {
  clearRouteSkeleton()
})

export default router
