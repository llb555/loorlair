<template>
  <router-link
    :to="gameDetailRoute(game)"
    class="rec-item"
    :aria-label="`View ${game.name} details`"
  >
    <div class="rec-thumb-wrap">
      <GameImage :game="game" icon-slot="icon" :display-px="72" aspect-ratio="1 / 1" />
    </div>
    <div class="rec-info">
      <span class="rec-name truncate">{{ game.name }}</span>
      <span class="rec-play">Play</span>
    </div>
  </router-link>
</template>

<script setup>
import { gameDetailRoute } from '@/utils/games.js'
import GameImage from './GameImage.vue'

defineProps({
  game: { type: Object, required: true },
})
</script>

<style scoped>
.rec-item {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 10px;
  background: var(--bg-elevated);
  border-radius: 14px;
  border: none;
  color: inherit;
  text-decoration: none;
  text-align: left;
  cursor: pointer;
  transition: background 0.2s;
}

.rec-item:hover {
  background: var(--bg-muted);
}

.rec-item:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.rec-thumb-wrap {
  width: 72px;
  height: 72px;
  border-radius: 12px;
  flex-shrink: 0;
  overflow: hidden;
}

.rec-thumb-wrap :deep(.app-image) {
  width: 100%;
  height: 100%;
  border-radius: 12px;
}

.rec-info {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.rec-name {
  font-size: 16px;
  font-weight: 600;
  line-height: 1.3;
  color: var(--text);
}

.rec-play {
  align-self: flex-start;
  background: var(--bg);
  color: var(--accent);
  border: 1px solid var(--border);
  font-size: 14px;
  font-weight: 600;
  padding: 9px 22px;
  min-height: 40px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
</style>
