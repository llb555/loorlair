import { ref } from 'vue'

export const routeLoading = ref(false)
export const booting = ref(true)
export const skeletonVariant = ref('games')

const SHOW_DELAY_MS = 80

let showTimer = null
let hideTimer = null

export function skeletonForRoute(name) {
  switch (name) {
    case 'games-home':
    case 'games-category':
    case 'games-search':
      return 'games'
    case 'article-list':
    case 'article-detail':
      return 'generic'
    case 'game-play':
      return 'game-detail'
    default:
      return 'generic'
  }
}

export function scheduleRouteSkeleton(to) {
  clearTimeout(showTimer)
  clearTimeout(hideTimer)
  skeletonVariant.value = skeletonForRoute(to.name)

  showTimer = setTimeout(() => {
    routeLoading.value = true
  }, SHOW_DELAY_MS)
}

export function clearRouteSkeleton() {
  clearTimeout(showTimer)
  hideTimer = setTimeout(() => {
    routeLoading.value = false
  }, 0)
}

export function finishBoot() {
  booting.value = false
}
