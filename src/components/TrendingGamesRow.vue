<template>
  <section
    class="trending-section"
    :class="{ 'trending-section--compact surface-card surface-card--accent': compact }"
    aria-labelledby="trending-heading"
  >
    <SectionTitle
      id="trending-heading"
      title="Trending Right Now"
      :align="compact ? 'left' : 'center'"
      class="trending-title"
    />
    <div class="trending-grid" :class="{ 'trending-grid--compact': compact }">
      <div
        v-for="(game, index) in games"
        :key="'trending-' + game.name"
        class="trending-row"
        :class="{ 'trending-row--compact': compact }"
      >
        <span v-if="compact" class="trending-rank" aria-hidden="true">{{ index + 1 }}</span>
        <GameIconItem :game="game" :fill="!compact" />
      </div>
    </div>
  </section>
</template>

<script setup>
import SectionTitle from './SectionTitle.vue'
import GameIconItem from './GameIconItem.vue'

defineProps({
  games: { type: Array, default: () => [] },
  /** Sidebar stack beside hero carousel (desktop home). */
  compact: { type: Boolean, default: false },
})
</script>

<style scoped>
.trending-section {
  margin-top: 16px;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  overflow-x: clip;
}

.trending-section--compact {
  margin-top: 0;
  flex: 1;
  width: 100%;
  max-width: 100%;
  padding: 20px 18px 18px;
  box-sizing: border-box;
}

.trending-section--compact .trending-title :deep(.section-title-wrap) {
  margin-bottom: 14px;
  background: none;
  border-bottom: 1px solid var(--border-subtle);
  padding-bottom: 8px;
}

.trending-section--compact .trending-title :deep(.section-title) {
  padding-bottom: 0;
  font-size: 18px;
  line-height: 1.25;
}

.trending-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px 8px;
}

.trending-grid--compact {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.trending-grid :deep(.icon-item.fill) {
  max-width: none;
  width: 100%;
}

.trending-grid :deep(.icon-wrap) {
  max-width: none;
  width: 100%;
}

.trending-grid :deep(.icon-name) {
  font-size: 11px;
}

.trending-grid--compact :deep(.icon-item) {
  flex-direction: row;
  align-items: center;
  width: 100%;
  max-width: none;
  gap: 12px;
  text-align: left;
}

.trending-grid--compact :deep(.icon-wrap) {
  width: 56px;
  height: 56px;
  flex-shrink: 0;
  margin-bottom: 0;
  border-radius: 14px;
}

.trending-grid--compact :deep(.icon-name) {
  flex: 1;
  min-width: 0;
  font-size: 13px;
  margin-bottom: 2px;
}

.trending-grid--compact :deep(.star-rating) {
  justify-content: flex-start;
}

.trending-row {
  min-width: 0;
}

.trending-row--compact {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
}

.trending-rank {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 700;
  color: var(--accent);
  background: rgba(var(--accent-rgb), 0.1);
}

.trending-row--compact :deep(.icon-item) {
  flex: 1;
  min-width: 0;
}

@media (max-width: 768px) {
  .trending-grid {
    gap: 10px 8px;
  }

  .trending-grid :deep(.icon-wrap) {
    border-radius: 12px;
  }

  .trending-grid :deep(.icon-name) {
    font-size: 11px;
  }
}

@media (max-width: 430px) {
  .trending-section {
    margin-top: 12px;
  }

  .trending-grid {
    gap: 8px 6px;
  }

  .trending-grid :deep(.icon-item.fill .icon-wrap) {
    max-width: none;
  }

  .trending-grid :deep(.icon-name) {
    font-size: 10px;
    line-height: 1.25;
  }
}
</style>
