<template>
  <router-link
    :to="gameDetailRoute(game)"
    class="related-card"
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
        icon-slot="card"
        :display-px="260"
        aspect-ratio="260 / 140"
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
    </div>
    <span class="related-name truncate">{{ game.name }}</span>
  </router-link>
</template>

<script setup>
import { toRef } from 'vue'
import { gameDetailRoute } from '@/utils/games.js'
import { useGameHoverPreview } from '@/composables/useGameHoverPreview.js'
import GameImage from './GameImage.vue'

const props = defineProps({
  game: { type: Object, required: true },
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
.related-card {
  display: block;
  width: 100%;
  padding: 0;
  border: none;
  background: var(--bg-card);
  border-radius: 16px;
  overflow: hidden;
  color: inherit;
  text-decoration: none;
  text-align: left;
  cursor: pointer;
  box-shadow: var(--shadow-sm);
  transition: transform 0.2s, box-shadow 0.2s;
}

.related-card:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-md);
}

.related-card:focus-visible {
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

.related-name {
  display: block;
  padding: 10px 12px;
  font-size: 13px;
  font-weight: 500;
  text-align: center;
}
</style>
