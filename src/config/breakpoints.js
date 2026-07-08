/** Layout breakpoints — keep in sync with CSS media queries. */
export const BP_DESKTOP_NAV = 1024
export const BP_TABLET = 768
export const BP_PHONE = 480
export const BP_PHONE_NARROW = 430

export function isMobileViewport(width = typeof window !== 'undefined' ? window.innerWidth : 0) {
  return width <= BP_TABLET
}

export function isNarrowPhone(width = typeof window !== 'undefined' ? window.innerWidth : 0) {
  return width <= BP_PHONE_NARROW
}
