<template>
  <router-link
    :to="gameDetailRoute(game)"
    class="game-tile"
    :class="variant"
    :aria-label="`View ${game.name} details`"
  >
    <div
      class="thumb-wrap"
      @mouseenter="onPointerEnter"
      @mouseleave="onPointerLeave"
    >
      <GameImage
        class="thumb-image"
        :class="{ 'thumb-image--hidden': previewActive }"
        :game="game"
        :icon-slot="variant === 'category' ? 'category' : 'card'"
        :display-px="260"
        aspect-ratio="260 / 140"
        :foreground-scale="1"
        :backdrop-scale="1.05"
        object-fit="contain"
        object-position="center center"
        alt=""
      />
      <video
        v-if="canPreview"
        v-show="previewActive"
        ref="videoRef"
        class="thumb-video"
        :src="previewActive ? videoSrc : undefined"
        muted
        loop
        playsinline
        preload="none"
        aria-hidden="true"
        @error="onVideoError"
      />
      <span v-if="game.label && variant !== 'category'" class="badge">{{ game.label }}</span>
    </div>
  </router-link>
</template>

<script setup>
import { toRef } from 'vue'
import { gameDetailRoute } from '@/utils/games.js'
import { useGameHoverPreview } from '@/composables/useGameHoverPreview.js'
import GameImage from './GameImage.vue'

const props = defineProps({
  game: { type: Object, required: true },
  variant: { type: String, default: 'default' },
  /** Enable hover gameplay preview (desktop pointer only). */
  hoverPreview: { type: Boolean, default: true },
})

const {
  previewActive,
  videoRef,
  videoSrc,
  canPreview,
  onPointerEnter,
  onPointerLeave,
  onVideoError,
} = useGameHoverPreview(toRef(props, 'game'), {
  enabled: toRef(props, 'hoverPreview'),
})
</script>

<style scoped>
.game-tile {
  display: block;
  width: 100%;
  color: inherit;
  text-decoration: none;
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
  box-shadow: var(--shadow-sm);
  transition:
    transform 0.18s ease,
    box-shadow 0.18s ease,
    border-color 0.18s ease;
}

.game-tile:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-md);
  border-color: rgba(var(--accent-rgb), 0.2);
}

.game-tile:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.thumb-wrap {
  position: relative;
  width: 100%;
  aspect-ratio: 260 / 140;
  background: var(--bg-card);
  overflow: hidden;
}

.thumb-wrap :deep(.thumb-image.app-image) {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  transition: opacity 0.28s ease;
}

.thumb-image--hidden {
  opacity: 0;
}

.thumb-video {
  position: absolute;
  inset: 0;
  z-index: 1;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center center;
  pointer-events: none;
  background: #000;
}

.badge {
  position: absolute;
  top: 8px;
  left: 8px;
  z-index: 2;
  background: var(--text);
  color: #fff;
  font-family: var(--font-mono);
  font-size: 9px;
  font-weight: 600;
  padding: 4px 8px;
  border-radius: 6px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.game-tile.category {
  border-radius: 12px;
}

.game-tile.category .thumb-wrap :deep(.thumb-image),
.game-tile.category .thumb-wrap :deep(img),
.game-tile.category .thumb-wrap :deep(.img-backdrop),
.game-tile.category .thumb-wrap :deep(.img-foreground),
.game-tile.category .thumb-wrap :deep(.img-fallback),
.game-tile.category .thumb-wrap :deep(.img-shimmer) {
  border-radius: 10px;
}

@media (max-width: 768px) {
  .game-tile.category {
    border-radius: 10px;
  }
}
</style>
