<template>
  <div class="page-shell games-page">
    <GamesNavbar
      v-model:query="searchDraft"
      :show-articles-shortcut="isHomeView"
      @toggle-menu="menuOpen = true"
      @close="clearSearch"
    />

    <SideMenu
      :open="menuOpen"
      :categories="menuCategories"
      :active-category="activeCategory"
      @close="menuOpen = false"
    />

    <main
      id="main-content"
      class="page-main games-main page-content"
      :class="{ 'games-main--category': !isHomeView }"
      tabindex="-1"
    >
      <header v-if="!isHomeView" class="page-header page-header--flush">
        <p class="page-eyebrow">Category</p>
        <h1 class="page-headline">{{ categoryPageTitle }}</h1>
        <p v-if="categoryGameCount" class="page-lead">
          {{ categoryGameCount }} free browser game{{ categoryGameCount === 1 ? '' : 's' }} — tap to play instantly.
        </p>
      </header>

      <template v-if="isHomeView">
        <!-- ① Hero：文案 + 轮播并排 -->
        <section class="home-hero-band" aria-label="Welcome">
          <div class="hero-band-grid">
            <div class="hero-copy">
              <p class="home-kicker">Free to play · No install</p>
              <h1 class="home-headline">
                Your next game is
                <span class="home-headline-accent">one click away</span>
              </h1>
              <p class="home-subline editorial-text">
                Curated HTML5 titles for quick breaks, long sessions, and everything in between.
              </p>
              <div class="hero-actions btn-row">
                <a href="#all-categories" class="btn btn-primary">Browse genres</a>
                <router-link to="/articles" class="btn btn-secondary">Read articles</router-link>
              </div>
            </div>
            <div class="hero-media">
              <GameCarousel class="hero-desktop" :games="carousel" contained />
              <MobileHeroBanner class="hero-mobile" :game="heroBannerGame" />
            </div>
          </div>
        </section>

        <!-- ② 编辑精选游戏：全宽双卡 -->
        <section class="home-strip home-featured-strip" aria-labelledby="home-featured-heading">
          <div class="strip-header">
            <div class="strip-header-text">
              <p class="strip-eyebrow">Hand-picked</p>
              <h2 id="home-featured-heading" class="strip-title">Editor's Choice Games</h2>
            </div>
          </div>
          <FeaturedGamesRow :games="featuredPair" class="featured-strip-row" />
        </section>

        <!-- ③ 热门趋势：全宽横条 -->
        <section class="home-strip home-trending-strip" aria-label="Trending games">
          <TrendingGamesRow :games="trending" class="trending-strip-row" />
        </section>

        <!-- ④ 编辑文章：全宽三列 -->
        <section class="home-strip home-articles-strip" aria-label="Editor's choice articles">
          <EditorChoiceArticles :articles="editorArticles" />
        </section>
      </template>

      <!-- ⑤ 分类浏览 -->
      <div
        id="all-categories"
        class="categories-wrap"
        :class="{ 'section-band home-categories': isHomeView, 'categories-wrap--category': !isHomeView }"
      >
        <template v-if="isHomeView">
          <span class="section-band__label">Browse by genre</span>
          <span class="section-band__hint">Scroll sideways inside each row to discover more games.</span>
        </template>
        <CategorySection
          v-for="section in categorySections"
          :key="section.type"
          :type="section.type"
          :games="section.games"
          :limit="isHomeView ? 8 : undefined"
        />
      </div>
    </main>

    <AppFooter />
  </div>
</template>

<script setup>
defineOptions({ name: 'GamesHome' })

import {
  ref,
  computed,
  watch,
  onMounted,
  onActivated,
  onDeactivated,
  onBeforeUnmount,
  nextTick,
} from 'vue'
import { useRoute, onBeforeRouteLeave } from 'vue-router'
import {
  saveScrollPosition,
  restoreScrollPosition,
  isScrollNearSavedPosition,
  isGamesListLeaveTarget,
  getScrollPosition,
} from '@/utils/scrollCache.js'
import {
  gamesData,
  sideMenuCategories,
  carouselGames,
  heroGame,
  trendingGames,
  featuredPairGames,
  categorySections as buildCategorySections,
  categoryLabel,
  gamesForCategory,
} from '@/utils/games.js'
import GamesNavbar from '@/components/GamesNavbar.vue'
import SideMenu from '@/components/SideMenu.vue'
import GameCarousel from '@/components/GameCarousel.vue'
import MobileHeroBanner from '@/components/MobileHeroBanner.vue'
import TrendingGamesRow from '@/components/TrendingGamesRow.vue'
import FeaturedGamesRow from '@/components/FeaturedGamesRow.vue'
import CategorySection from '@/components/CategorySection.vue'
import AppFooter from '@/components/AppFooter.vue'
import EditorChoiceArticles from '@/components/EditorChoiceArticles.vue'
import { featuredArticles } from '@/utils/articles.js'
import {
  applyHomeIconPreloads,
  clearGameIconPreloads,
} from '@/utils/resourceHints.js'

const route = useRoute()

const props = defineProps({
  category: { type: String, default: '' },
})

const menuOpen = ref(false)
const searchDraft = ref('')
const menuCategories = sideMenuCategories()

const activeCategory = computed(() => props.category?.toLowerCase() || 'home')

const isHomeView = computed(() => !props.category)

const carousel = computed(() => carouselGames(gamesData))
const heroBannerGame = computed(() => {
  const list = carouselGames(gamesData)
  return list[0] || heroGame(gamesData)
})
const trending = computed(() => trendingGames(gamesData).slice(0, 3))

const featuredPair = computed(() => featuredPairGames(gamesData))
const editorArticles = computed(() => featuredArticles(6))

const categorySections = computed(() => {
  if (props.category) {
    const label = categoryLabel(props.category)
    const games = gamesForCategory(props.category, gamesData)
    return games.length ? [{ type: label, games }] : []
  }
  return buildCategorySections(gamesData, { homePreview: true, perSection: 8 })
})

const categoryPageTitle = computed(() =>
  props.category ? categoryLabel(props.category) : ''
)

const categoryGameCount = computed(() => {
  if (!props.category) return 0
  return gamesForCategory(props.category, gamesData).length
})

function clearSearch() {
  searchDraft.value = ''
}

function scrollToHash() {
  if (route.hash === '#all-categories') {
    setTimeout(() => {
      document.getElementById('all-categories')?.scrollIntoView({ behavior: 'smooth' })
    }, 100)
  }
}

onBeforeRouteLeave((to) => {
  if (isGamesListLeaveTarget(to.name)) return
  saveScrollPosition(route.fullPath)
})

onDeactivated(() => {
  if (!isHomeView.value) clearGameIconPreloads()
})

function refreshHomePreloads() {
  if (!isHomeView.value) return
  applyHomeIconPreloads(gamesData)
}

watch(isHomeView, (home) => {
  if (home) refreshHomePreloads()
  else clearGameIconPreloads()
})

function applyScrollOnEnter() {
  if (props.category) {
    window.scrollTo(0, 0)
    return
  }

  const saved = getScrollPosition(route.fullPath)
  if (saved && !isScrollNearSavedPosition(route.fullPath)) {
    restoreScrollPosition(route.fullPath)
    return
  }

  if (route.hash === '#all-categories') {
    scrollToHash()
  }
}

onBeforeUnmount(() => {
  clearGameIconPreloads()
})

onMounted(() => {
  refreshHomePreloads()
  applyScrollOnEnter()
  if (window.innerWidth <= 768 && window.scrollX !== 0) {
    window.scrollTo({ left: 0, top: window.scrollY })
  }
})

watch(
  () => route.hash,
  (hash) => {
    if (hash === '#all-categories' && isHomeView.value) scrollToHash()
  },
)

onActivated(() => {
  refreshHomePreloads()
  nextTick(() => {
    applyScrollOnEnter()
  })
})
</script>

<style scoped>
.games-page {
  padding-top: calc(var(--header-h-mobile) + var(--safe-top));
  padding-bottom: var(--safe-bottom);
}

.games-main {
  flex: 1;
  min-width: 0;
  width: 100%;
  max-width: 100%;
  overflow-x: clip;
}

.games-main .categories-wrap {
  max-width: 100%;
  min-width: 0;
}

.games-main--category {
  padding-top: 8px;
}

.games-main--category .categories-wrap {
  margin-top: 0;
}

.games-main--category :deep(.category-block) {
  margin-top: 12px;
}

.games-main--category :deep(.category-block:first-child) {
  margin-top: 0;
}

.games-main--category :deep(.category-header) {
  margin-bottom: 12px;
}

.games-main--category :deep(.category-header .section-title-wrap) {
  margin-bottom: 0;
}

/* ── ① Hero band ── */
.home-hero-band {
  padding-bottom: 8px;
}

.hero-band-grid {
  display: grid;
  grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
  gap: 32px 40px;
  align-items: center;
}

.hero-copy {
  min-width: 0;
}

.home-kicker {
  margin: 0 0 10px;
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--loot-green);
}

.home-headline {
  margin: 0 0 14px;
  font-family: var(--font-display);
  font-size: clamp(28px, 4.2vw, 46px);
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.03em;
  color: var(--text);
}

.home-headline-accent {
  display: block;
  background: linear-gradient(120deg, var(--loot-green) 0%, var(--accent) 55%, var(--accent-light) 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.home-subline {
  margin: 0 0 20px;
  font-size: clamp(15px, 1.8vw, 17px);
  line-height: 1.6;
  color: var(--text-muted);
  max-width: 420px;
}

.hero-actions {
  margin-top: 4px;
}

.hero-media {
  min-width: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.hero-media :deep(.carousel-section--contained) {
  width: 100%;
}

.hero-media :deep(.carousel-stage) {
  max-width: none;
  padding: 0;
}

.hero-mobile,
.hero-desktop {
  width: 100%;
}

.hero-desktop {
  display: block;
}

.hero-mobile {
  display: none;
}

/* ── Shared strip sections ── */
.home-strip {
  margin-top: 44px;
}

.strip-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 18px;
}

.strip-eyebrow {
  margin: 0 0 4px;
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--loot-green);
}

.strip-title {
  margin: 0;
  font-family: var(--font-serif);
  font-size: clamp(22px, 3vw, 30px);
  font-weight: 400;
  line-height: 1.15;
  letter-spacing: -0.01em;
  color: var(--text);
}

/* ② Featured */
.home-featured-strip {
  margin-top: 36px;
}

.featured-strip-row :deep(.featured-row) {
  gap: 18px;
}

/* ③ Trending */
.home-trending-strip {
  margin-top: 40px;
}

.home-trending-strip :deep(.trending-section) {
  margin-top: 0;
}

.home-trending-strip :deep(.section-title-wrap) {
  margin-bottom: 16px;
}

.home-trending-strip :deep(.trending-grid) {
  gap: 14px 12px;
}

/* ④ Articles — full width 3-col */
.home-articles-strip {
  margin-top: 44px;
}

.home-articles-strip :deep(.articles-section) {
  margin-top: 0;
}

.home-articles-strip :deep(.articles-grid) {
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

/* ⑤ Categories */
.home-categories {
  margin-top: 48px;
}

.categories-wrap--category {
  margin-top: 0;
}

.categories-wrap--category :deep(.category-block) {
  margin-top: 0;
}

.categories-wrap--category :deep(.category-header) {
  display: none;
}

@media (min-width: 1024px) {
  .games-page {
    padding-top: var(--header-h-desktop);
  }
}

@media (max-width: 1024px) {
  .hero-band-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
  }

  .hero-copy {
    order: 1;
  }

  .hero-media {
    order: 2;
  }

  .home-articles-strip :deep(.articles-grid) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 768px) {
  .games-main--category.page-content {
    padding-left: 12px;
    padding-right: 12px;
  }

  .games-main.page-content {
    padding: 8px 12px 28px;
    overflow-x: clip;
  }

  .home-hero-band {
    padding-bottom: 4px;
  }

  .home-headline {
    font-size: clamp(26px, 7vw, 34px);
  }

  .home-headline-accent {
    display: inline;
  }

  .home-subline {
    font-size: 15px;
    margin-bottom: 16px;
  }

  .home-kicker {
    font-size: 10px;
    margin-bottom: 8px;
  }

  .hero-actions {
    flex-direction: column;
    align-items: stretch;
  }

  .hero-actions .btn {
    width: 100%;
    justify-content: center;
  }

  .hero-desktop {
    display: none;
  }

  .hero-mobile {
    display: block;
  }

  .home-strip {
    margin-top: 28px;
  }

  .home-featured-strip {
    margin-top: 24px;
  }

  .home-trending-strip {
    margin-top: 28px;
  }

  .home-articles-strip {
    margin-top: 32px;
  }

  .home-articles-strip :deep(.articles-grid) {
    grid-template-columns: minmax(0, 1fr);
  }

  .home-categories {
    margin-top: 32px;
  }

  .featured-strip-row :deep(.featured-row) {
    gap: 12px;
  }
}

@media (max-width: 430px) {
  .games-main.page-content,
  .games-main--category.page-content {
    padding-left: max(12px, env(safe-area-inset-left, 0px));
    padding-right: max(12px, env(safe-area-inset-right, 0px));
    padding-bottom: 24px;
  }

  .hero-media,
  .home-categories {
    width: 100%;
    min-width: 0;
    overflow-x: clip;
  }
}
</style>
