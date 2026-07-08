<template>
  <div class="page-shell search-page">
    <GamesNavbar
      v-model:query="query"
      @toggle-menu="menuOpen = true"
    />

    <SideMenu
      :open="menuOpen"
      :categories="menuCategories"
      active-category="home"
      @close="menuOpen = false"
    />

    <main id="main-content" class="page-main search-main page-content" tabindex="-1">
      <header class="page-header">
        <p class="page-eyebrow">Discover</p>
        <h1 class="page-headline page-headline--serif">{{ pageTitle }}</h1>
        <p v-if="query" class="page-lead">
          {{ results.length }} game{{ results.length === 1 ? '' : 's' }} matching
          <strong class="query-term">"{{ query }}"</strong>
        </p>
        <p v-else class="page-lead">Search by title, genre, or keyword — no download required.</p>
      </header>

      <div v-if="results.length" class="content-grid results-grid">
        <GameCard
          v-for="game in results"
          :key="game.src || game.name"
          :game="game"
          variant="category"
        />
      </div>

      <div v-else class="state-block surface-card surface-card--inset">
        <p class="state-block__title">{{ query ? 'No matches' : 'Start typing' }}</p>
        <p class="state-block__msg">
          {{ query ? 'Try a shorter keyword or browse categories from the menu.' : 'Enter a game name or tag in the search bar above.' }}
        </p>
        <div class="btn-row" style="justify-content: center">
          <router-link to="/games" class="btn btn-primary">Browse all games</router-link>
        </div>
      </div>
    </main>

    <AppFooter />
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { gamesData, sideMenuCategories, filterGames } from '@/utils/games.js'
import GamesNavbar from '@/components/GamesNavbar.vue'
import SideMenu from '@/components/SideMenu.vue'
import GameCard from '@/components/GameCard.vue'
import AppFooter from '@/components/AppFooter.vue'

const route = useRoute()

const menuOpen = ref(false)
const query = ref('')

const menuCategories = sideMenuCategories()

const results = computed(() => filterGames(gamesData, query.value))

const pageTitle = computed(() =>
  query.value.trim() ? 'Search Results' : 'Search Games'
)

watch(
  () => route.query.q,
  (q) => {
    query.value = String(q ?? '')
  },
  { immediate: true }
)
</script>

<style scoped>
.search-main {
  padding-top: 16px;
  padding-bottom: 48px;
}

.query-term {
  color: var(--text);
  font-weight: 600;
}

.results-grid :deep(.game-tile) {
  width: 100%;
}

@media (min-width: 1024px) {
  .search-page {
    padding-top: var(--header-h-desktop);
  }
}
</style>
