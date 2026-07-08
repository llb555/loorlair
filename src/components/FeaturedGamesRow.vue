<template>
  <div class="featured-row" :class="{ 'featured-row--stacked': stacked }">
    <FeaturedGameItem
      v-for="(game, index) in games"
      :key="game.name"
      :game="game"
      :lead="stacked && index === 0"
    />
  </div>
</template>

<script setup>
import FeaturedGameItem from './FeaturedGameItem.vue'

defineProps({
  games: { type: Array, default: () => [] },
  /** Vertical stack with a larger lead card (home bento). */
  stacked: { type: Boolean, default: false },
})
</script>

<style scoped>
.featured-row {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.featured-row--stacked {
  grid-template-columns: minmax(0, 1fr);
  gap: 14px;
}

@media (max-width: 768px) {
  .featured-row {
    gap: 12px;
  }

  .featured-row--stacked {
    gap: 10px;
  }
}
</style>
