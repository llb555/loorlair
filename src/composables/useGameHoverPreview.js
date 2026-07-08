import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { gameVideoSrc } from '@/utils/gameImages.js'

const DEFAULT_HOVER_DELAY_MS = 700

/**
 * After pointer dwell, swap a static tile for a muted gameplay loop (desktop hover only).
 * @param {import('vue').Ref<object | undefined> | (() => object | undefined)} gameSource
 * @param {{ delay?: number, enabled?: import('vue').Ref<boolean> | boolean }} [options]
 */
export function useGameHoverPreview(gameSource, options = {}) {
  const previewActive = ref(false)
  const videoRef = ref(null)
  const videoFailed = ref(false)
  const canHoverPreview = ref(false)

  let hoverTimer = null

  const delay = options.delay ?? DEFAULT_HOVER_DELAY_MS

  function resolveGame() {
    if (typeof gameSource === 'function') return gameSource()
    return gameSource?.value
  }

  function isEnabled() {
    const flag = options.enabled
    if (flag == null) return true
    return typeof flag === 'boolean' ? flag : flag.value
  }

  const videoSrc = computed(() => {
    const game = resolveGame()
    return game ? gameVideoSrc(game) : ''
  })

  const canPreview = computed(
    () => isEnabled() && canHoverPreview.value && !!videoSrc.value && !videoFailed.value
  )

  onMounted(() => {
    if (typeof window === 'undefined') return
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    canHoverPreview.value = finePointer.matches && !reduceMotion.matches
  })

  function syncPlayback() {
    const el = videoRef.value
    if (!el || !previewActive.value) return
    el.play().catch(() => {})
  }

  function onPointerEnter() {
    if (!canPreview.value) return
    clearTimeout(hoverTimer)
    hoverTimer = setTimeout(() => {
      previewActive.value = true
      requestAnimationFrame(syncPlayback)
    }, delay)
  }

  function onPointerLeave() {
    clearTimeout(hoverTimer)
    hoverTimer = null
    if (previewActive.value) {
      videoRef.value?.pause()
      previewActive.value = false
    }
  }

  function onVideoError() {
    videoFailed.value = true
    previewActive.value = false
  }

  onBeforeUnmount(() => {
    clearTimeout(hoverTimer)
    videoRef.value?.pause()
  })

  return {
    previewActive,
    videoRef,
    videoSrc,
    canPreview,
    onPointerEnter,
    onPointerLeave,
    onVideoError,
  }
}
