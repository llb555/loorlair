import { ref, onMounted, onUnmounted, watch } from 'vue'

/** @param {object | null | undefined} game */
export function isHorizontalGame(game) {
  if (!game) return false
  const h = game.horizontal
  return h === true || h === 'true' || h === 1
}

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

/**
 * Trap Tab focus inside container while active.
 * @param {import('vue').Ref<HTMLElement | null>} containerRef
 * @param {import('vue').Ref<boolean> | import('vue').ComputedRef<boolean>} isActive
 */
export function useFocusTrap(containerRef, isActive) {
  let previousFocus = null

  function handleKeydown(e) {
    if (!isActive.value || e.key !== 'Tab' || !containerRef.value) return

    const nodes = [...containerRef.value.querySelectorAll(FOCUSABLE)].filter(
      (el) => el.offsetParent !== null || el === document.activeElement
    )

    if (!nodes.length) return

    const first = nodes[0]
    const last = nodes[nodes.length - 1]

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  }

  function activate() {
    previousFocus = document.activeElement
    const el = containerRef.value
    if (!el) return
    const first = el.querySelector(FOCUSABLE)
    if (first) first.focus()
    document.addEventListener('keydown', handleKeydown)
  }

  function deactivate() {
    document.removeEventListener('keydown', handleKeydown)
    if (previousFocus && typeof previousFocus.focus === 'function') {
      try {
        previousFocus.focus({ preventScroll: true })
      } catch {
        previousFocus.focus()
      }
    }
    previousFocus = null
  }

  watch(
    isActive,
    (active) => {
      if (active) {
        requestAnimationFrame(activate)
      } else {
        deactivate()
      }
    },
    { flush: 'post' }
  )

  onUnmounted(deactivate)
}

/**
 * @param {() => void} handler
 * @param {import('vue').Ref<boolean> | import('vue').ComputedRef<boolean>} isActive
 */
export function useEscapeKey(handler, isActive) {
  function onKeydown(e) {
    if (isActive.value && e.key === 'Escape') {
      e.preventDefault()
      handler()
    }
  }

  watch(isActive, (active) => {
    if (active) {
      document.addEventListener('keydown', onKeydown)
    } else {
      document.removeEventListener('keydown', onKeydown)
    }
  })

  onUnmounted(() => document.removeEventListener('keydown', onKeydown))
}

/** Portrait orientation on a narrow viewport (phones). */
export function usePortraitNarrow() {
  const isPortraitNarrow = ref(false)

  function update() {
    const portrait = window.matchMedia('(orientation: portrait)').matches
    const narrow = window.matchMedia('(max-width: 900px)').matches
    isPortraitNarrow.value = portrait && narrow
  }

  onMounted(() => {
    update()
    window.addEventListener('resize', update)
    window.addEventListener('orientationchange', update)
  })

  onUnmounted(() => {
    window.removeEventListener('resize', update)
    window.removeEventListener('orientationchange', update)
  })

  return { isPortraitNarrow }
}
