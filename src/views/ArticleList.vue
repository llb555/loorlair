<template>
  <div class="page-shell articles-page">
    <GamesNavbar
      v-model:query="searchDraft"
      @toggle-menu="menuOpen = true"
      @close="clearSearch"
    />

    <SideMenu
      :open="menuOpen"
      :categories="menuCategories"
      active-category="articles"
      @close="menuOpen = false"
    />

    <main id="main-content" class="page-main articles-main page-content" tabindex="-1">
      <header class="page-header">
        <p class="page-eyebrow">Editorial</p>
        <h1 class="page-headline page-headline--serif">Articles</h1>
        <p class="articles-intro page-lead">
          Original guides, industry analysis, and game impressions from the {{ siteName }} editorial team.
        </p>
      </header>

      <router-link
        v-if="spotlight && !searchQuery && !activeCategory"
        :to="articleRoute(spotlight)"
        class="spotlight-card surface-card surface-card--accent"
      >
        <div class="spotlight-thumb">
          <img
            v-if="spotlightCover && !spotlightCoverFailed"
            :src="spotlightCover"
            :alt="spotlight.title"
            class="spotlight-img"
            fetchpriority="high"
            @error="spotlightCoverFailed = true"
          />
          <div v-else class="spotlight-fallback" aria-hidden="true">
            {{ spotlight.title.charAt(0) }}
          </div>
        </div>
        <div class="spotlight-body">
          <span class="spotlight-badge">Editor's pick</span>
          <span v-if="spotlightCategory" class="spotlight-cat">{{ spotlightCategory }}</span>
          <h2 class="spotlight-title">{{ spotlight.title }}</h2>
          <p class="spotlight-excerpt">{{ spotlight.excerpt }}</p>
          <span class="spotlight-meta">{{ spotlightMeta }}</span>
        </div>
      </router-link>

      <div class="articles-toolbar">
        <div class="search-wrap">
          <svg
            class="search-icon"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3-3" />
          </svg>
          <input
            v-model="searchQuery"
            type="search"
            class="search-input"
            placeholder="Search articles…"
            aria-label="Search articles"
          />
          <button
            v-if="searchQuery"
            type="button"
            class="search-clear"
            aria-label="Clear search"
            @click="searchQuery = ''"
          >
            ×
          </button>
        </div>

        <div class="category-filters" role="tablist" aria-label="Article categories">
          <button
            type="button"
            class="category-chip"
            :class="{ active: !activeCategory }"
            role="tab"
            :aria-selected="!activeCategory"
            @click="setCategory('')"
          >
            All
          </button>
          <button
            v-for="cat in ARTICLE_CATEGORIES"
            :key="cat.id"
            type="button"
            class="category-chip"
            :class="{ active: activeCategory === cat.id }"
            role="tab"
            :aria-selected="activeCategory === cat.id"
            @click="setCategory(cat.id)"
          >
            {{ cat.label }}
          </button>
        </div>
      </div>

      <p v-if="filtered.length" class="results-count" aria-live="polite">
        {{ filtered.length }} article{{ filtered.length === 1 ? '' : 's' }}
      </p>

      <div v-if="filtered.length" class="articles-list">
        <ArticleCard
          v-for="item in filtered"
          :key="item.slug"
          :article="item"
        />
      </div>

      <p v-else class="empty-hint">No articles match your search or filter.</p>
    </main>

    <AppFooter />
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  filterArticles,
  spotlightArticle,
  articleRoute,
  articleCoverUrl,
  articleCategoryLabel,
  articleReadingLabel,
  ARTICLE_CATEGORIES,
} from '@/utils/articles.js'
import { sideMenuCategories } from '@/utils/games.js'
import GamesNavbar from '@/components/GamesNavbar.vue'
import SideMenu from '@/components/SideMenu.vue'
import ArticleCard from '@/components/ArticleCard.vue'
import AppFooter from '@/components/AppFooter.vue'
import { SITE_NAME } from '@/config/site.js'

const siteName = SITE_NAME
const route = useRoute()
const router = useRouter()

const menuOpen = ref(false)
const searchDraft = ref('')
const searchQuery = ref('')
const activeCategory = ref('')
const spotlightCoverFailed = ref(false)

const menuCategories = sideMenuCategories()
const spotlight = computed(() => spotlightArticle())
const spotlightCover = computed(() => articleCoverUrl(spotlight.value))
const spotlightCategory = computed(() =>
  spotlight.value ? articleCategoryLabel(spotlight.value) : ''
)
const spotlightMeta = computed(() => {
  const a = spotlight.value
  if (!a) return ''
  try {
    const date = new Date(a.publishedAt).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
    const updated =
      a.updatedAt &&
      a.updatedAt !== a.publishedAt &&
      new Date(a.updatedAt).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    const datePart = updated ? `${date} · Updated ${updated}` : date
    return `${datePart} · ${articleReadingLabel(a)}`
  } catch {
    return articleReadingLabel(a)
  }
})

const filtered = computed(() => filterArticles(searchQuery.value, activeCategory.value))

function syncFromRoute() {
  const cat = typeof route.query.category === 'string' ? route.query.category : ''
  activeCategory.value = ARTICLE_CATEGORIES.some((c) => c.id === cat) ? cat : ''
}

watch(() => route.query.category, syncFromRoute, { immediate: true })

function setCategory(id) {
  const next = id ? { category: id } : {}
  router.replace({ name: 'article-list', query: next })
}

function clearSearch() {
  searchDraft.value = ''
}
</script>

<style scoped>
.articles-page {
  padding-top: calc(var(--header-h-mobile) + var(--safe-top));
  padding-bottom: var(--safe-bottom);
}

.articles-main {
  flex: 1;
  padding-bottom: 48px;
}

.articles-intro {
  max-width: 580px;
}

.spotlight-card {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 0;
  margin-bottom: 28px;
  overflow: hidden;
  text-decoration: none;
  color: inherit;
  transition:
    border-color 0.2s,
    transform 0.2s,
    box-shadow 0.2s;
}

.spotlight-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

@media (min-width: 720px) {
  .spotlight-card {
    grid-template-columns: 280px minmax(0, 1fr);
  }
}

.spotlight-thumb {
  min-height: 180px;
  background: var(--bg-card);
}

.spotlight-img {
  width: 100%;
  height: 100%;
  min-height: 180px;
  object-fit: cover;
  display: block;
}

.spotlight-fallback {
  min-height: 180px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 48px;
  font-weight: 700;
  color: var(--accent);
  background: linear-gradient(135deg, hsl(28 45% 28%), hsl(28 55% 18%));
}

.spotlight-body {
  padding: 20px 22px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.spotlight-badge {
  align-self: flex-start;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--text);
  background: var(--accent);
  padding: 4px 10px;
  border-radius: 999px;
}

.spotlight-cat {
  font-size: 12px;
  font-weight: 600;
  color: var(--accent);
}

.spotlight-title {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(22px, 3vw, 28px);
  font-weight: 700;
  line-height: 1.25;
  letter-spacing: -0.02em;
  color: var(--text);
}

.spotlight-excerpt {
  margin: 0;
  font-family: var(--font-editorial);
  font-size: 15px;
  line-height: 1.6;
  color: var(--text-muted);
}

.spotlight-meta {
  font-size: 13px;
  color: var(--text-muted);
}

.articles-toolbar {
  margin-bottom: 16px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.search-wrap {
  display: flex;
  align-items: center;
  gap: 10px;
  background: var(--bg-elevated);
  border-radius: 28px;
  padding: 0 16px;
  border: 1px solid transparent;
  transition: border-color 0.2s;
}

.search-wrap:focus-within {
  border-color: var(--accent);
}

.search-wrap .search-icon {
  flex-shrink: 0;
  color: var(--text-muted);
}

.search-input {
  flex: 1;
  border: none;
  background: transparent;
  color: var(--text);
  font-size: 16px;
  padding: 14px 0;
  outline: none;
  min-width: 0;
}

.search-input::placeholder {
  color: var(--text-faint);
}

.search-clear {
  color: var(--text-muted);
  font-size: 22px;
  line-height: 1;
  padding: 4px 8px;
}

.search-clear:hover {
  color: var(--accent);
}

.search-input::-webkit-search-cancel-button {
  -webkit-appearance: none;
  appearance: none;
  display: none;
}

.search-input::-moz-search-clear-button {
  display: none;
}

.category-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.category-chip {
  min-height: var(--touch-target-min);
  padding: 8px 14px;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--bg-subtle);
  color: var(--text-secondary);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition:
    background 0.2s,
    border-color 0.2s,
    color 0.2s;
}

.category-chip:hover {
  border-color: rgba(70, 224, 28, 0.45);
}

.category-chip.active {
  background: rgba(53, 207, 92, 0.18);
  border-color: var(--accent);
  color: var(--text);
}

.results-count {
  margin: 0 0 12px;
  font-size: 13px;
  color: var(--text-muted);
}

.articles-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-width: 0;
}

.empty-hint {
  text-align: center;
  color: var(--text-muted);
  font-size: 15px;
  padding: 48px 20px;
}

@media (min-width: 1024px) {
  .articles-page {
    padding-top: var(--header-h-desktop);
  }
}

@media (max-width: 768px) {
  .articles-main {
    padding-top: 8px;
  }

  .articles-toolbar {
    margin-bottom: 16px;
  }

  .search-wrap {
    padding: 0 14px;
  }

  .articles-list {
    gap: 12px;
  }

  .empty-hint {
    padding: 36px 16px;
    font-size: 14px;
  }
}

@media (max-width: 430px) {
  .articles-main.page-content {
    padding-left: max(12px, env(safe-area-inset-left, 0px));
    padding-right: max(12px, env(safe-area-inset-right, 0px));
  }
}
</style>
