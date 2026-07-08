<template>
  <div class="slide-card" @click="$emit('click')">
    <div
      class="slide-media"
      @mouseenter="onPointerEnter"
      @mouseleave="onPointerLeave"
    >
      <GameImage
        class="slide-image"
        :class="{ 'slide-image--hidden': previewActive }"
        :game="game"
        icon-slot="carousel"
        :display-px="displayPx"
        :eager="eager"
        aspect-ratio="260 / 140"
        object-fit="contain"
        object-position="center center"
        alt=""
      />
      <video
        v-if="canPreview"
        v-show="previewActive"
        ref="videoRef"
        class="slide-video"
        :src="previewActive ? videoSrc : undefined"
        muted
        loop
        playsinline
        preload="none"
        aria-hidden="true"
        @error="onVideoError"
      />
    </div>
  </div>
</template>

<script setup>
import { toRef } from 'vue'
import { useGameHoverPreview } from '@/composables/useGameHoverPreview.js'
import GameImage from './GameImage.vue'

const props = defineProps({
  game: { type: Object, required: true },
  displayPx: { type: Number, default: 520 },
  eager: { type: Boolean, default: false },
})

defineEmits(['click'])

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
.slide-card {
  position: relative;
  display: block;
  width: 100%;
  border-radius: 14px;
  overflow: hidden;
  background: var(--bg);
  border: 2px solid var(--border-subtle);
  box-shadow: var(--shadow-sm);
  cursor: pointer;
  transition:
    border-color 0.3s ease,
    box-shadow 0.3s ease;
}

.slide-card:hover {
  border-color: rgba(68, 214, 63, 0.45);
}

.slide-media {
  position: relative;
  width: 100%;
  aspect-ratio: 260 / 140;
  background: var(--bg-card);
  overflow: hidden;
}

.slide-media :deep(.slide-image.app-image) {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  transition: opacity 0.28s ease;
}

.slide-image--hidden {
  opacity: 0;
}

.slide-video {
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
</style>
