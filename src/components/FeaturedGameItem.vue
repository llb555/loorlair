<template>
  <router-link
    :to="gameDetailRoute(game)"
    class="featured-item"
    :class="{ 'featured-item--lead': lead }"
    :aria-label="`View ${game.name} details`"
  >
    <div
      class="featured-media"
      @mouseenter="onPointerEnter"
      @mouseleave="onPointerLeave"
    >
      <GameImage
        class="featured-image"
        :class="{ 'featured-image--hidden': previewActive }"
        :game="game"
        icon-slot="featured"
        :display-px="520"
        aspect-ratio="16 / 10"
        object-fit="contain"
        object-position="center center"
        alt=""
      />
      <video
        v-if="canPreview"
        v-show="previewActive"
        ref="videoRef"
        class="featured-video"
        :src="previewActive ? videoSrc : undefined"
        muted
        loop
        playsinline
        preload="none"
        aria-hidden="true"
        @error="onVideoError"
      />
    </div>
    <span class="featured-name truncate">{{ game.name }}</span>
  </router-link>
</template>

<script setup>
import { toRef } from 'vue'
import { gameDetailRoute } from '@/utils/games.js'
import { useGameHoverPreview } from '@/composables/useGameHoverPreview.js'
import GameImage from './GameImage.vue'

const props = defineProps({
  game: { type: Object, required: true },
  lead: { type: Boolean, default: false },
})

const {
  previewActive,
  videoRef,
  videoSrc,
  canPreview,
  onPointerEnter,
  onPointerLeave,
  onVideoError,
} = useGameHoverPreview(toRef(props, 'game'))
</script>

<style scoped>
.featured-item {
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: var(--bg-elevated);
  padding: 0;
  border: 1px solid var(--border-subtle);
  box-shadow: var(--shadow-sm);
  color: inherit;
  text-decoration: none;
  text-align: left;
  cursor: pointer;
  transition:
    transform 0.2s,
    box-shadow 0.2s,
    border-color 0.2s;
}

.featured-item:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-md);
  border-color: rgba(var(--accent-rgb), 0.18);
}

.featured-item:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.featured-media {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 10;
  background: var(--bg-card);
  overflow: hidden;
}

.featured-media :deep(.featured-image.app-image) {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  transition: opacity 0.28s ease;
}

.featured-image--hidden {
  opacity: 0;
}

.featured-video {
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

.featured-name {
  display: block;
  padding: 12px 14px;
  font-family: var(--font-display);
  font-size: 14px;
  font-weight: 600;
  letter-spacing: -0.01em;
  text-align: left;
  width: 100%;
  border-top: 1px solid var(--border-subtle);
  background: var(--bg-elevated);
}

.featured-item--lead .featured-media {
  aspect-ratio: 16 / 9;
}

.featured-item--lead .featured-name {
  font-size: 16px;
  font-weight: 600;
}

@media (max-width: 768px) {
  .featured-item {
    border-radius: 14px;
    -webkit-tap-highlight-color: transparent;
  }

  .featured-name {
    padding: 10px 12px;
    font-size: 14px;
    text-align: left;
  }
}
</style>
