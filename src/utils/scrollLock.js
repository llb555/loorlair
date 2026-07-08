/** Reference-counted body scroll lock (safe for stacked modals). */
let depth = 0
let lockedScrollY = 0
let previousBodyStyles = null

function getScrollbarWidth() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return 0
  return window.innerWidth - document.documentElement.clientWidth
}

/** Scroll position preserved while the body is locked (window.scrollY reads as 0). */
export function getLockedScrollY() {
  return lockedScrollY
}

export function isBodyScrollLocked() {
  return depth > 0
}

function applyBodyLock() {
  const body = document.body
  lockedScrollY = window.scrollY
  previousBodyStyles = {
    overflow: body.style.overflow,
    position: body.style.position,
    top: body.style.top,
    left: body.style.left,
    right: body.style.right,
    width: body.style.width,
    paddingRight: body.style.paddingRight,
  }

  const scrollbarWidth = getScrollbarWidth()
  body.style.overflow = 'hidden'
  body.style.position = 'fixed'
  body.style.top = `-${lockedScrollY}px`
  body.style.left = '0'
  body.style.right = '0'
  body.style.width = '100%'
  if (scrollbarWidth > 0) {
    body.style.paddingRight = `${scrollbarWidth}px`
  }
}

function releaseBodyLock(restoreScroll = true) {
  const body = document.body
  const y = lockedScrollY
  const saved = previousBodyStyles

  body.style.overflow = saved?.overflow ?? ''
  body.style.position = saved?.position ?? ''
  body.style.top = saved?.top ?? ''
  body.style.left = saved?.left ?? ''
  body.style.right = saved?.right ?? ''
  body.style.width = saved?.width ?? ''
  body.style.paddingRight = saved?.paddingRight ?? ''

  previousBodyStyles = null
  window.scrollTo(0, restoreScroll ? y : 0)
}

export function lockBodyScroll() {
  if (typeof document === 'undefined') return
  if (depth === 0) applyBodyLock()
  depth += 1
}

/** @param {{ restore?: boolean }} [options] */
export function unlockBodyScroll(options = {}) {
  if (typeof document === 'undefined') return
  if (depth <= 0) return
  const { restore = true } = options
  depth -= 1
  if (depth === 0) releaseBodyLock(restore)
}

/** Force reset (e.g. route change). Does not restore the pre-lock scroll position. */
export function resetBodyScrollLock() {
  if (typeof document === 'undefined') return
  if (depth > 0) releaseBodyLock(false)
  depth = 0
  lockedScrollY = 0
}
