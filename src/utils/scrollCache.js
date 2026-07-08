import { getLockedScrollY, isBodyScrollLocked } from './scrollLock.js'

/** In-memory scroll positions keyed by route fullPath */
const positions = new Map()

/** @returns {{ left: number, top: number }} */
export function readCurrentScrollPosition() {
  if (typeof window === 'undefined') {
    return { left: 0, top: 0 }
  }
  return {
    left: window.scrollX,
    top: isBodyScrollLocked() ? getLockedScrollY() : window.scrollY,
  }
}

export function browserRouteFullPath() {
  if (typeof window === 'undefined') return ''
  return `${window.location.pathname}${window.location.search}${window.location.hash}`
}

export function saveScrollPosition(key, position = readCurrentScrollPosition()) {
  if (!key || typeof window === 'undefined') return
  positions.set(key, {
    left: position.left,
    top: position.top,
  })
}

export function getScrollPosition(key) {
  return positions.get(key) ?? null
}

export function clearScrollPosition(key) {
  if (!key) return
  positions.delete(key)
}

export function isGamesListRoute(route) {
  return route.name === 'games-home' || route.name === 'games-category'
}

/** True when navigating back to the games hub from a detail page. */
export function isReturningToGamesList(fromName, toName) {
  return (
    (toName === 'games-home' || toName === 'games-category') &&
    (fromName === 'game-play' ||
      fromName === 'article-detail' ||
      fromName === 'article-list')
  )
}

/** Routes that should snapshot games-home / games-category scroll before leave. */
export function isGamesListLeaveTarget(toName) {
  return (
    toName === 'game-play' ||
    toName === 'article-detail' ||
    toName === 'article-list'
  )
}

export function isScrollNearSavedPosition(key, threshold = 4) {
  const pos = getScrollPosition(key)
  if (!pos || typeof window === 'undefined') return false
  return (
    Math.abs(window.scrollX - pos.left) <= threshold &&
    Math.abs(window.scrollY - pos.top) <= threshold
  )
}

/** Restore cached scroll after keep-alive activation / route return. */
export function restoreScrollPosition(key) {
  const pos = getScrollPosition(key)
  if (!pos) return false

  const apply = () => {
    window.scrollTo({ left: pos.left, top: pos.top, behavior: 'instant' })
  }

  apply()
  requestAnimationFrame(() => {
    requestAnimationFrame(apply)
  })
  return true
}

export function scrollPositionForRestore(key) {
  const pos = getScrollPosition(key)
  if (!pos) return null
  if (pos.top <= 0 && pos.left <= 0) return null
  return { left: pos.left, top: pos.top }
}
