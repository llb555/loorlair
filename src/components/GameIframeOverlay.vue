<template>
  <div
    ref="overlayRef"
    class="iframe-overlay"
    :class="{ horizontal: isHorizontal }"
    role="dialog"
    aria-modal="true"
    :aria-labelledby="titleId"
    :aria-describedby="describedBy"
  >
    <header class="overlay-header">
      <button
        ref="closeBtnRef"
        type="button"
        class="close-btn"
        aria-label="Close game"
        @click="close"
      >
        ×
      </button>
      <span :id="titleId" class="overlay-title truncate">{{ title }}</span>
      <button
        v-if="canFullscreen"
        type="button"
        class="fullscreen-btn"
        :aria-label="isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'"
        @click="toggleFullscreen"
      >
        <svg
          v-if="!isFullscreen"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          aria-hidden="true"
        >
          <path d="M8 3H5a2 2 0 00-2 2v3m18 0V5a2 2 0 00-2-2h-3m0 18h3a2 2 0 002-2v-3M3 16v3a2 2 0 002 2h3" />
        </svg>
        <svg
          v-else
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          aria-hidden="true"
        >
          <path d="M8 3v3a2 2 0 01-2 2H3m18 0h-3a2 2 0 01-2-2V3m0 18v-3a2 2 0 012-2h3M3 16h3a2 2 0 012 2v3" />
        </svg>
      </button>
    </header>

    <p v-if="showCasinoNotice" class="casino-play-notice" role="note">
      <span class="casino-play-badge" aria-hidden="true">18+</span>
      Entertainment only — virtual chips, no real money.
    </p>

    <div
      v-if="showLandscapeTip"
      :id="landscapeTipId"
      class="landscape-tip"
      role="status"
    >
      <span class="tip-icon" aria-hidden="true">↻</span>
      <p class="tip-text">
        This game plays best in <strong>landscape</strong>. Rotate your device for the full view.
      </p>
      <button type="button" class="tip-dismiss" @click="dismissLandscapeTip">
        Got it
      </button>
    </div>

    <div class="overlay-body">
      <div v-if="loading && !loadError" class="loading" aria-live="polite">
        <span class="spinner" aria-hidden="true" />
        <p class="loading-text">{{ loadingMessage }}</p>
        <p v-if="loadingSlow" class="loading-hint">
          Larger games can take up to {{ loadTimeoutSec }} seconds. Please wait…
        </p>
      </div>

      <div v-if="loadError" class="error-panel" role="alert">
        <p class="error-title">Couldn’t load this game</p>
        <p class="error-msg">{{ errorMessage }}</p>
        <div class="error-actions">
          <button type="button" class="btn-retry" @click="retry">Try again</button>
          <button type="button" class="btn-close" @click="close">Close</button>
        </div>
      </div>

      <iframe
        v-show="!loadError"
        :key="frameKey"
        :src="url"
        class="game-frame"
        :title="`${title} — playable game`"
        allow="autoplay; fullscreen; gamepad"
        allowfullscreen
        frameborder="0"
        @load="onFrameLoad"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useFocusTrap, useEscapeKey, usePortraitNarrow } from '@/utils/a11y.js'
import { lockBodyScroll, unlockBodyScroll } from '@/utils/scrollLock.js'
import {
  GAME_LOAD_TIMEOUT_MS,
  GAME_LOAD_SLOW_HINT_MS,
  logGameEmbedFailure,
} from '@/utils/gameEmbedLoad.js'

const props = defineProps({
  url: { type: String, required: true },
  title: { type: String, default: 'Game' },
  horizontal: { type: Boolean, default: false },
  showCasinoNotice: { type: Boolean, default: false },
})

const emit = defineEmits(['close'])

const LANDSCAPE_TIP_KEY = 'llgame_landscape_tip_dismissed'

const overlayRef = ref(null)
const closeBtnRef = ref(null)
const isActive = ref(true)
const loading = ref(true)
const loadError = ref(false)
const loadingSlow = ref(false)
const loadTimedOut = ref(false)
const frameKey = ref(0)
const isFullscreen = ref(false)
const tipDismissedSession = ref(false)

const titleId = 'game-overlay-title'
const landscapeTipId = 'game-overlay-landscape-tip'

const { isPortraitNarrow } = usePortraitNarrow()

const isHorizontal = computed(() => props.horizontal)

const showLandscapeTip = computed(
  () =>
    isHorizontal.value &&
    isPortraitNarrow.value &&
    !tipDismissedSession.value
)

const describedBy = computed(() =>
  showLandscapeTip.value ? landscapeTipId : undefined
)

const canFullscreen = computed(
  () => typeof document !== 'undefined' && !!document.documentElement?.requestFullscreen
)

const loadTimeoutSec = computed(() => Math.round(GAME_LOAD_TIMEOUT_MS / 1000))

const loadingMessage = computed(() =>
  loadingSlow.value ? 'Still loading…' : 'Loading game…'
)

const errorMessage = computed(() => {
  if (loadTimedOut.value) {
    return `The game did not finish loading within ${loadTimeoutSec.value} seconds. Your connection may be slow, or this game may be unavailable on the server. Try again or check your network.`
  }
  return 'The game server may be unavailable, or your connection timed out. Check your network and try again.'
})

let loadTimer = null
let slowHintTimer = null

useFocusTrap(overlayRef, isActive)
useEscapeKey(() => close(), isActive)

function clearLoadTimer() {
  if (loadTimer) {
    clearTimeout(loadTimer)
    loadTimer = null
  }
}

function clearSlowHintTimer() {
  if (slowHintTimer) {
    clearTimeout(slowHintTimer)
    slowHintTimer = null
  }
}

function failLoad(reason) {
  loading.value = false
  loadError.value = true
  loadTimedOut.value = reason.includes('timeout')
  logGameEmbedFailure({
    title: props.title,
    url: props.url,
    reason,
  })
}

function startLoadTimer() {
  clearLoadTimer()
  clearSlowHintTimer()
  loadingSlow.value = false
  loadTimedOut.value = false

  slowHintTimer = setTimeout(() => {
    if (loading.value && !loadError.value) {
      loadingSlow.value = true
    }
  }, GAME_LOAD_SLOW_HINT_MS)

  loadTimer = setTimeout(() => {
    if (loading.value) {
      failLoad(`timeout (${loadTimeoutSec.value}s)`)
    }
  }, GAME_LOAD_TIMEOUT_MS)
}

function resetLoadState() {
  loading.value = true
  loadError.value = false
  loadingSlow.value = false
  loadTimedOut.value = false
  startLoadTimer()
}

function onFrameLoad() {
  clearLoadTimer()
  clearSlowHintTimer()
  loading.value = false
  loadError.value = false
  loadingSlow.value = false
  loadTimedOut.value = false
}

function retry() {
  frameKey.value += 1
  resetLoadState()
}

function close() {
  if (document.fullscreenElement) {
    document.exitFullscreen().catch(() => {})
  }
  isActive.value = false
  emit('close')
}

function dismissLandscapeTip() {
  tipDismissedSession.value = true
  try {
    sessionStorage.setItem(LANDSCAPE_TIP_KEY, '1')
  } catch {
    /* private mode */
  }
}

async function toggleFullscreen() {
  const el = overlayRef.value
  if (!el) return
  try {
    if (!document.fullscreenElement) {
      await el.requestFullscreen()
    } else {
      await document.exitFullscreen()
    }
  } catch {
    /* unsupported or denied */
  }
}

function onFullscreenChange() {
  isFullscreen.value = !!document.fullscreenElement
}

watch(
  () => props.url,
  () => {
    frameKey.value += 1
    resetLoadState()
  },
  { immediate: true }
)

onMounted(() => {
  try {
    tipDismissedSession.value = sessionStorage.getItem(LANDSCAPE_TIP_KEY) === '1'
  } catch {
    tipDismissedSession.value = false
  }
  document.addEventListener('fullscreenchange', onFullscreenChange)
  lockBodyScroll()
})

onUnmounted(() => {
  clearLoadTimer()
  clearSlowHintTimer()
  document.removeEventListener('fullscreenchange', onFullscreenChange)
  unlockBodyScroll()
  if (document.fullscreenElement) {
    document.exitFullscreen().catch(() => {})
  }
})
</script>

<style scoped>
.iframe-overlay {
  position: fixed;
  inset: 0;
  z-index: 600;
  background: #000;
  display: flex;
  flex-direction: column;
}

.overlay-header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 16px;
  background: #2d2d2d;
  flex-shrink: 0;
}

.casino-play-notice {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0;
  padding: 8px 14px;
  flex-shrink: 0;
  font-size: 13px;
  font-weight: 600;
  line-height: 1.4;
  color: rgba(255, 255, 255, 0.95);
  background: linear-gradient(90deg, rgba(255, 168, 40, 0.25), rgba(255, 80, 60, 0.15));
  border-bottom: 1px solid rgba(255, 190, 70, 0.4);
}

.casino-play-badge {
  flex-shrink: 0;
  padding: 2px 8px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 800;
  color: #1a1208;
  background: #ffd966;
}

.close-btn,
.fullscreen-btn {
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 6px 10px;
  border-radius: 8px;
  flex-shrink: 0;
}

.close-btn {
  font-size: 28px;
  line-height: 1;
}

.fullscreen-btn {
  margin-left: auto;
}

.close-btn:focus-visible,
.fullscreen-btn:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.overlay-title {
  flex: 1;
  font-size: 16px;
  font-weight: 500;
  min-width: 0;
}

.landscape-tip {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 16px;
  background: linear-gradient(90deg, #3d2814, #2d2d2d);
  border-bottom: 1px solid rgba(255, 140, 0, 0.35);
  flex-shrink: 0;
}

.tip-icon {
  font-size: 22px;
  color: var(--accent);
  flex-shrink: 0;
}

.tip-text {
  flex: 1;
  font-size: 13px;
  line-height: 1.4;
  color: rgba(255, 255, 255, 0.9);
  margin: 0;
}

.tip-text strong {
  color: #fff;
}

.tip-dismiss {
  flex-shrink: 0;
  padding: 6px 14px;
  border-radius: 16px;
  background: var(--accent);
  color: #fff;
  font-size: 12px;
  font-weight: 600;
}

.overlay-body {
  position: relative;
  flex: 1;
  min-height: 0;
}

.game-frame {
  width: 100%;
  height: 100%;
  border: none;
}

/* Horizontal games: maximize play area in landscape on mobile */
@media (max-width: 900px) and (orientation: landscape) {
  .iframe-overlay.horizontal .overlay-header {
    padding: 6px 12px;
  }

  .iframe-overlay.horizontal .overlay-title {
    font-size: 14px;
  }

  .iframe-overlay.horizontal .landscape-tip {
    display: none;
  }
}

.loading {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  background: #111;
  z-index: 1;
}

.loading-text {
  color: var(--text-muted);
  font-size: 14px;
}

.loading-hint {
  max-width: 320px;
  margin-top: 4px;
  color: rgba(255, 255, 255, 0.55);
  font-size: 13px;
  line-height: 1.45;
  text-align: center;
}

.spinner {
  width: 40px;
  height: 40px;
  border: 3px solid #333;
  border-top-color: var(--accent);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

.error-panel {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 24px;
  text-align: center;
  background: #111;
  z-index: 2;
}

.error-title {
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 10px;
}

.error-msg {
  color: var(--text-muted);
  font-size: 15px;
  line-height: 1.5;
  max-width: 360px;
  margin-bottom: 24px;
}

.error-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  justify-content: center;
}

.btn-retry {
  padding: 12px 28px;
  background: var(--accent);
  color: #fff;
  font-size: 15px;
  font-weight: 600;
  border-radius: 28px;
}

.btn-retry:hover {
  background: var(--accent-light);
}

.btn-close {
  padding: 12px 28px;
  border: 1px solid #555;
  color: #fff;
  font-size: 15px;
  font-weight: 500;
  border-radius: 28px;
}

.btn-close:hover {
  border-color: var(--accent);
  color: var(--accent);
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@media (max-width: 430px) {
  .overlay-header {
    padding: 8px max(12px, env(safe-area-inset-right, 0px)) 8px
      max(12px, env(safe-area-inset-left, 0px));
    gap: 8px;
  }

  .overlay-title {
    font-size: 14px;
  }

  .close-btn {
    font-size: 24px;
    padding: 4px 8px;
  }

  .landscape-tip {
    flex-wrap: wrap;
    align-items: flex-start;
    gap: 8px;
    padding: 10px max(12px, env(safe-area-inset-right, 0px)) 10px
      max(12px, env(safe-area-inset-left, 0px));
  }

  .tip-text {
    flex: 1 1 180px;
    font-size: 12px;
    min-width: 0;
  }

  .tip-dismiss {
    margin-left: auto;
    padding: 6px 12px;
    font-size: 11px;
  }

  .loading-hint {
    max-width: min(100%, 280px);
    padding: 0 16px;
    font-size: 12px;
  }

  .error-panel {
    padding: 20px 16px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .spinner {
    animation: none;
    border-top-color: var(--accent);
  }
}
</style>
