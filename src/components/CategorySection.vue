<template>
  <section class="category-block" :id="sectionId">
    <div class="category-shell surface-card">
      <header class="category-header">
        <SectionTitle :title="type" serif class="category-title" />
        <router-link
          v-if="showCategoryLink"
          :to="categoryRoute"
          class="category-more-btn"
        >
          {{ categoryLinkLabel }}
        </router-link>
      </header>

      <div class="games-scroll" tabindex="0" :aria-label="`${type} games`">
        <div class="games-track">
          <GameCard
            v-for="game in displayGames"
            :key="(game.src || game.name) + '-' + type"
            :game="game"
            variant="category"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { gamesData, gamesForCategory } from '@/utils/games.js'
import SectionTitle from './SectionTitle.vue'
import GameCard from './GameCard.vue'

const props = defineProps({
  type: { type: String, required: true },
  games: { type: Array, required: true },
  /** 首页预览数量；有值时显示「查看分类」按钮 */
  limit: { type: Number, default: undefined },
})

const sectionId = computed(() => props.type.toLowerCase().replace(/\s+/g, '-'))

const showCategoryLink = computed(
  () => props.limit != null && props.limit > 0
)

const totalInCategory = computed(() =>
  gamesForCategory(props.type, gamesData).length
)

const displayGames = computed(() => {
  if (props.limit == null || props.limit <= 0) return props.games
  return props.games.slice(0, props.limit)
})

const categoryRoute = computed(() => ({
  name: 'games-category',
  params: { type: props.type.toLowerCase() },
}))

const categoryLinkLabel = computed(() => {
  const total = totalInCategory.value
  if (showCategoryLink.value && total > 0) {
    return `View all ${total} games`
  }
  return `View ${props.type}`
})
</script>

<style scoped>
.category-block {
  margin-top: 20px;
}

.category-shell {
  padding: 22px 20px 18px;
}

.category-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px 16px;
  margin-bottom: 16px;
  flex-wrap: wrap;
}

.category-header :deep(.section-title-wrap) {
  margin-bottom: 0;
  flex: 1;
  min-width: 0;
}

.category-header :deep(.section-title-wrap.centered) {
  align-items: flex-start;
  text-align: left;
}

.category-header :deep(.section-title-wrap.centered .title-accent) {
  width: 36px;
  height: 3px;
}

.category-header :deep(.section-title) {
  text-align: left;
  padding-bottom: 0;
  font-size: clamp(20px, 2.8vw, 28px);
  line-height: 1.2;
}

.category-more-btn {
  flex-shrink: 0;
  padding: 8px 18px;
  border: 1.5px solid var(--text);
  border-radius: 999px;
  color: var(--text);
  font-family: var(--font-display);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.02em;
  line-height: 1.2;
  white-space: nowrap;
  transition:
    background 0.2s,
    color 0.2s,
    border-color 0.2s,
    transform 0.15s;
}

.category-more-btn:hover {
  background: var(--text);
  border-color: var(--text);
  color: #fff;
}

.category-more-btn:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}

.games-scroll {
  overflow-x: auto;
  overflow-y: hidden;
  -webkit-overflow-scrolling: touch;
  scroll-snap-type: x mandatory;
  scrollbar-width: thin;
  scrollbar-color: rgba(0, 0, 0, 0.28) rgba(0, 0, 0, 0.08);
  padding-bottom: 10px;
}

.games-scroll:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 4px;
  border-radius: 12px;
}

.games-scroll::-webkit-scrollbar {
  height: 6px;
}

.games-scroll::-webkit-scrollbar-track {
  background: rgba(0, 0, 0, 0.08);
  border-radius: 999px;
}

.games-scroll::-webkit-scrollbar-thumb {
  background: rgba(0, 0, 0, 0.28);
  border-radius: 999px;
}

.games-track {
  display: flex;
  flex-wrap: nowrap;
  gap: 12px;
  min-width: min-content;
}

.games-track :deep(.game-tile) {
  flex: 0 0 min(220px, calc((100% - 48px) / 5));
  width: min(220px, calc((100% - 48px) / 5));
  scroll-snap-align: start;
}

@media (max-width: 1024px) {
  .games-track :deep(.game-tile) {
    flex: 0 0 min(200px, 36vw);
    width: min(200px, 36vw);
  }
}

@media (max-width: 768px) {
  .category-block {
    margin-top: 16px;
  }

  .category-shell {
    padding: 16px 14px 12px;
    border-radius: 16px;
  }

  .category-header {
    flex-direction: column;
    align-items: stretch;
    margin-bottom: 12px;
  }

  .category-header :deep(.section-title) {
    font-size: 18px;
  }

  .category-more-btn {
    align-self: flex-start;
    min-height: var(--touch-target-min);
    display: inline-flex;
    align-items: center;
    padding: 8px 16px;
    font-size: 12px;
  }

  .games-track {
    gap: 10px;
  }

  .games-track :deep(.game-tile) {
    flex: 0 0 min(168px, 72vw);
    width: min(168px, 72vw);
  }
}

@media (max-width: 430px) {
  .category-block {
    width: 100%;
    min-width: 0;
  }

  .games-track {
    gap: 8px;
  }
}
</style>
