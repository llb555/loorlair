<template>
  <section v-if="game" class="hero-featured">
    <div class="hero-card">
      <router-link
        :to="gameDetailRoute(game)"
        class="hero-image"
        :aria-label="`View ${game.name} details`"
      >
        <GameImage :game="game" icon-slot="hero" :display-px="400" eager aspect-ratio="4 / 3" />
      </router-link>
      <div class="hero-meta">
        <h2 class="hero-name">{{ game.name }}</h2>
        <span class="hero-type">{{ game.type }}</span>
        <StarRating :rating="game.Rating" />
        <router-link
          :to="gameDetailRoute(game)"
          class="hero-play"
          :aria-label="`View ${game.name} details`"
        >
          Play
        </router-link>
      </div>
    </div>
  </section>
</template>

<script setup>
import { gameDetailRoute } from '@/utils/games.js'
import GameImage from './GameImage.vue'
import StarRating from './StarRating.vue'

defineProps({
  game: { type: Object, default: null },
})
</script>

<style scoped>
.hero-featured {
  padding: 0 0 8px;
}

.hero-card {
  display: flex;
  gap: 20px;
  align-items: center;
  background: var(--bg-elevated);
  border-radius: var(--radius-lg);
  overflow: hidden;
  padding: 16px;
}

.hero-image {
  position: relative;
  width: 200px;
  flex-shrink: 0;
  border-radius: var(--radius);
  overflow: hidden;
  aspect-ratio: 4 / 3;
  background: var(--bg-card);
  padding: 0;
  border: none;
  cursor: pointer;
  display: block;
  text-decoration: none;
}

.hero-image:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.hero-image :deep(.app-image) {
  width: 100%;
  height: 100%;
}

.hero-meta {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
}

.hero-name {
  font-size: 26px;
  font-weight: 500;
}

.hero-type {
  display: inline-block;
  font-size: 13px;
  color: var(--text-muted);
  text-transform: capitalize;
}

.hero-play {
  align-self: flex-start;
  margin-top: 8px;
  background: var(--accent);
  color: var(--text);
  font-weight: 600;
  font-size: 15px;
  padding: 10px 36px;
  border-radius: 24px;
  transition: background 0.2s, transform 0.15s;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
}

.hero-play:focus-visible {
  outline: 2px solid #fff;
  outline-offset: 2px;
}

.hero-play:hover {
  background: var(--accent-light);
  transform: scale(1.03);
}

@media (max-width: 640px) {
  .hero-card {
    flex-direction: column;
    align-items: stretch;
  }

  .hero-image {
    width: 100%;
  }

  .hero-name {
    font-size: 20px;
  }
}
</style>
