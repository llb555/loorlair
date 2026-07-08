import { ref, computed } from 'vue'
import { getGameEmbedUrl } from '@/utils/games.js'
import { isHorizontalGame } from '@/utils/a11y.js'
import { lockBodyScroll, unlockBodyScroll } from '@/utils/scrollLock.js'
import { saveScrollPosition, browserRouteFullPath } from '@/utils/scrollCache.js'
const previewGame = ref(null)
const isPlaying = ref(false)
const directPlay = ref(false)

export function useGamePreview() {
  const isOpen = computed(() => !!previewGame.value && !directPlay.value)

  const embedUrl = computed(() =>
    previewGame.value ? getGameEmbedUrl(previewGame.value.src) : ''
  )

  const isLandscape = computed(() => isHorizontalGame(previewGame.value))

  function openPreview(game) {
    if (!game) return
    saveScrollPosition(browserRouteFullPath())
    previewGame.value = game
    directPlay.value = false
    isPlaying.value = false
    lockBodyScroll()
  }

  function openGameDirect(game) {
    if (!game) return
    saveScrollPosition(browserRouteFullPath())
    previewGame.value = game
    directPlay.value = true
    isPlaying.value = true
    lockBodyScroll()
  }

  function closePreview() {
    previewGame.value = null
    isPlaying.value = false
    directPlay.value = false
    unlockBodyScroll()
  }

  function releasePreviewScroll() {
    unlockBodyScroll()
  }

  function playPreview() {
    if (!previewGame.value) return
    isPlaying.value = true
  }

  function closePlay() {
    isPlaying.value = false
    if (directPlay.value) {
      directPlay.value = false
      previewGame.value = null
      unlockBodyScroll()
    }
  }

  const sessionActive = computed(() => isOpen.value || isPlaying.value)

  return {
    previewGame,
    isOpen,
    isPlaying,
    directPlay,
    sessionActive,
    embedUrl,
    isLandscape,
    openPreview,
    openGameDirect,
    closePreview,
    releasePreviewScroll,
    playPreview,
    closePlay,
  }
}

/** @param {object} game */
export function openGamePreview(game) {
  const { openPreview } = useGamePreview()
  openPreview(game)
}

/** @param {object} game — open iframe immediately, no preview sheet */
export function openGameDirect(game) {
  const { openGameDirect: playDirect } = useGamePreview()
  playDirect(game)
}
