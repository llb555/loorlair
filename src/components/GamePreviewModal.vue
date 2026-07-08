<template>
  <Teleport to="body">
    <Transition name="preview-fade" @after-leave="onAfterLeave">
      <div
        v-if="isOpen && previewGame"
        ref="dialogRef"
        class="preview-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="game-preview-modal-title"
      >
        <button
          type="button"
          class="preview-backdrop"
          aria-label="Close preview"
          @click="closePreview"
        />

        <div class="preview-sheet">
          <button
            type="button"
            class="preview-close"
            aria-label="Close preview"
            @click="closePreview"
          >
            ×
          </button>

          <CasinoEntertainmentNotice v-if="showCasinoDisclaimer" class="preview-casino-notice" />

          <GamePreviewCard
            :game="previewGame"
            title-id="game-preview-modal-title"
            compact
            :paused="isPlaying"
            @play="playPreview"
          />

          <router-link
            :to="detailRoute"
            class="view-details"
            @click="onViewDetails"
          >
            View game details
          </router-link>
        </div>
      </div>
    </Transition>

    <GameIframeOverlay
      v-if="isPlaying && embedUrl"
      :url="embedUrl"
      :title="previewGame?.name"
      :horizontal="isLandscape"
      :show-casino-notice="showCasinoDisclaimer"
      @close="onClosePlay"
    />
  </Teleport>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { gameDetailRoute, isCasinoStyleGame } from '@/utils/games.js'
import { useGamePreview } from '@/composables/useGamePreview.js'
import { useFocusTrap, useEscapeKey } from '@/utils/a11y.js'
import CasinoEntertainmentNotice from './CasinoEntertainmentNotice.vue'
import GamePreviewCard from './GamePreviewCard.vue'
import GameIframeOverlay from './GameIframeOverlay.vue'

const dialogRef = ref(null)

const {
  previewGame,
  isOpen,
  isPlaying,
  sessionActive,
  embedUrl,
  isLandscape,
  closePreview,
  releasePreviewScroll,
  playPreview,
  closePlay,
} = useGamePreview()

const detailRoute = computed(() =>
  previewGame.value ? gameDetailRoute(previewGame.value) : '/games'
)

const showCasinoDisclaimer = computed(() => isCasinoStyleGame(previewGame.value))

useFocusTrap(dialogRef, isOpen)
useEscapeKey(() => {
  if (isPlaying.value) {
    closePlay()
  } else {
    closePreview()
  }
}, sessionActive)

function onClosePlay() {
  closePlay()
}

function onViewDetails() {
  closePreview()
}

watch(isOpen, (open) => {
  if (!open) closePlay()
})

function onAfterLeave() {
  releasePreviewScroll()
}
</script>

<style scoped>
.preview-modal {
  position: fixed;
  inset: 0;
  z-index: 550;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  pointer-events: none;
}

.preview-backdrop {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.72);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  pointer-events: auto;
  border: none;
  cursor: default;
}

.preview-sheet {
  position: relative;
  z-index: 1;
  width: min(100%, 480px);
  pointer-events: auto;
}

.preview-casino-notice {
  margin-bottom: 12px;
}

.preview-close {
  position: absolute;
  top: -44px;
  right: 0;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(45, 45, 45, 0.95);
  color: var(--text);
  font-size: 26px;
  line-height: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2;
}

.preview-close:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.view-details {
  display: block;
  margin-top: 14px;
  text-align: center;
  color: var(--accent);
  font-size: 14px;
  font-weight: 500;
}

.view-details:hover {
  text-decoration: underline;
}

.view-details:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
  border-radius: 4px;
}

.preview-fade-enter-active {
  transition: opacity 0.22s ease;
}

.preview-fade-leave-active {
  transition: opacity 0.16s ease;
}

.preview-fade-enter-active .preview-sheet {
  transition: transform 0.22s ease, opacity 0.22s ease;
}

.preview-fade-leave-active .preview-sheet {
  transition: opacity 0.16s ease;
}

.preview-fade-enter-from,
.preview-fade-leave-to {
  opacity: 0;
}

.preview-fade-enter-from .preview-sheet {
  transform: translateY(16px) scale(0.96);
  opacity: 0;
}

.preview-fade-leave-to .preview-sheet {
  opacity: 0;
}

@media (max-width: 768px) {
  .preview-modal {
    align-items: flex-end;
    padding: 0;
  }

  .preview-sheet {
    width: 100%;
    max-height: min(92dvh, calc(100dvh - var(--safe-top)));
    overflow-y: auto;
    overflow-x: hidden;
    -webkit-overflow-scrolling: touch;
    border-radius: 16px 16px 0 0;
    padding-bottom: var(--safe-bottom);
  }

  .preview-close {
    top: 10px;
    right: max(10px, env(safe-area-inset-right, 0px));
    width: var(--touch-target-min);
    height: var(--touch-target-min);
    font-size: 24px;
    background: rgba(0, 0, 0, 0.55);
  }

  .view-details {
    padding: 0 16px calc(12px + var(--safe-bottom));
    font-size: 14px;
    min-height: var(--touch-target-min);
    display: flex;
    align-items: center;
    justify-content: center;
  }
}
</style>
