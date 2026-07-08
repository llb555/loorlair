<template>
  <section v-if="game" class="mobile-hero">
    <div class="mobile-hero-card">
      <div
        class="mobile-hero-bg"
        :style="{ backgroundImage: `url(${bannerSrc})` }"
        aria-hidden="true"
      />
      <div class="mobile-hero-body">
        <router-link
          :to="gameDetailRoute(game)"
          class="mobile-hero-main"
          :aria-label="`View ${game.name} details`"
        >
          <div class="mobile-hero-icon">
            <GameImage :game="game" icon-slot="icon" :display-px="48" aspect-ratio="1 / 1" eager />
          </div>
          <div class="mobile-hero-text">
            <h2 class="mobile-hero-name truncate">{{ game.name }}</h2>
            <span class="mobile-hero-type">{{ game.type }}</span>
          </div>
        </router-link>
        <button
          type="button"
          class="mobile-hero-play"
          :aria-label="`Play ${game.name} now`"
          @click="playNow"
        >
          Play
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { gameDetailRoute } from '@/utils/games.js'
import { gameHeroBgSrc } from '@/utils/gameImages.js'
import { openGameDirect } from '@/composables/useGamePreview.js'
import GameImage from './GameImage.vue'

const props = defineProps({
  game: { type: Object, default: null },
})

const bannerSrc = computed(() =>
  props.game ? gameHeroBgSrc(props.game) : ''
)

function playNow() {
  if (props.game) openGameDirect(props.game)
}
</script>

<style scoped>
.mobile-hero {
  padding: 0;
}

.mobile-hero-card {
  position: relative;
  border-radius: 16px;
  overflow: hidden;
  background: var(--bg-elevated);
}

.mobile-hero-bg {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  filter: blur(18px) brightness(0.45);
  transform: scale(1.08);
}

.mobile-hero-body {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  min-width: 0;
}

.mobile-hero-main {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0;
  border: none;
  background: none;
  color: inherit;
  text-align: left;
  text-decoration: none;
  cursor: pointer;
}

.mobile-hero-main:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
  border-radius: 10px;
}

.mobile-hero-icon {
  width: 48px;
  height: 48px;
  flex-shrink: 0;
  border-radius: 12px;
  overflow: hidden;
  background: var(--bg-card);
}

.mobile-hero-icon :deep(.app-image) {
  width: 100%;
  height: 100%;
}

.mobile-hero-text {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.mobile-hero-name {
  font-size: 18px;
  font-weight: 600;
  line-height: 1.25;
}

.mobile-hero-type {
  font-size: 13px;
  color: var(--text-muted);
  text-transform: capitalize;
}

.mobile-hero-play {
  flex-shrink: 0;
  background: var(--accent);
  color: var(--text);
  font-size: 14px;
  font-weight: 600;
  padding: 10px 22px;
  min-height: 40px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  cursor: pointer;
  transition: background 0.2s, transform 0.15s;
}

.mobile-hero-play:hover {
  background: var(--accent-light);
  transform: scale(1.03);
}

.mobile-hero-play:focus-visible {
  outline: 2px solid #fff;
  outline-offset: 2px;
}

@media (max-width: 768px) {
  .mobile-hero-play {
    min-height: var(--touch-target-min);
    padding: 10px 20px;
  }
}

@media (max-width: 430px) {
  .mobile-hero-body {
    gap: 6px;
    padding: 10px;
  }

  .mobile-hero-main {
    gap: 10px;
  }

  .mobile-hero-icon {
    width: 44px;
    height: 44px;
  }

  .mobile-hero-name {
    font-size: 16px;
  }

  .mobile-hero-play {
    padding: 9px 16px;
    min-height: 38px;
    font-size: 13px;
  }
}
</style>
