<template>
  <header class="site-header">
    <!-- Desktop -->
    <div class="header-pc">
      <div class="left">
        <button
          v-if="showCategoryBack"
          type="button"
          class="icon-btn back-btn"
          aria-label="Go back"
          @click="goBack"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
        <router-link to="/games" class="logo-link" :aria-label="`${siteName} home`">
          <img :src="siteLogo" alt="" class="logo-img" width="187" height="120" decoding="async" />
        </router-link>
      </div>
      <nav class="nav" aria-label="Main navigation">
        <div
          v-for="item in navItems"
          :key="item.id"
          class="nav-item"
          :class="{ active: isActive(item), all: item.id === 'all' }"
        >
          <router-link
            v-if="item.id !== 'all'"
            :to="item.to"
            :aria-current="isActive(item) ? 'page' : undefined"
          >
            {{ item.label }}
          </router-link>
          <router-link
            v-else-if="isGamesHome"
            :to="item.to"
            :aria-current="isAllCategoriesAnchor ? 'page' : undefined"
            @click="onAllHomeClick"
          >
            {{ item.label }}
          </router-link>
          <button
            v-else
            type="button"
            :aria-label="`Open menu — ${item.label}`"
            @click="$emit('toggle-menu')"
          >
            {{ item.label }}
          </button>
        </div>
      </nav>
      <div v-if="showSearch" class="right">
        <button
          v-if="showSearch"
          type="button"
          class="search-trigger"
          aria-label="Search games"
          @click="openSearchOverlay"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3-3" />
          </svg>
        </button>
      </div>
    </div>

    <!-- Mobile -->
    <div class="header-mobile">
      <div class="top">
        <button
          v-if="showCategoryBack"
          type="button"
          class="icon-btn back-btn"
          aria-label="Go back"
          @click="goBack"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
        <button
          v-else
          type="button"
          class="icon-btn"
          aria-label="Open category menu"
          @click="$emit('toggle-menu')"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
        <router-link to="/games" class="center" :aria-label="`${siteName} home`">
          <img :src="siteLogo" alt="" class="logo-img mobile" width="187" height="120" decoding="async" />
        </router-link>
        <div v-if="showSearch" class="mobile-header-actions">
          <router-link
            v-if="showArticlesShortcut"
            to="/articles"
            class="articles-shortcut"
            aria-label="Go to Articles"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
            </svg>
          </router-link>
          <button
            type="button"
            class="icon-btn"
            aria-label="Search games"
            @click="openSearchOverlay"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3-3" />
            </svg>
          </button>
        </div>
        <span v-else class="icon-spacer" aria-hidden="true" />
      </div>
    </div>

    <GameSearchOverlay
      v-if="showSearch"
      v-model:open="searchOpen"
      :query="query"
      @update:query="onOverlayQuery"
      @submit="onSearchSubmit"
      @close="$emit('close')"
      @toggle-menu="$emit('toggle-menu')"
    />
  </header>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { SITE_LOGO, SITE_NAME } from '@/config/site.js'
import { NAV_CATEGORIES } from '@/utils/games.js'

const siteLogo = SITE_LOGO
const siteName = SITE_NAME
import GameSearchOverlay from './GameSearchOverlay.vue'

const props = defineProps({
  query: { type: String, default: '' },
  /** @deprecated Overlay replaces inline mobile panel */
  expanded: { type: Boolean, default: false },
  showSearch: { type: Boolean, default: true },
  /** Show Articles icon on mobile header (home). */
  showArticlesShortcut: { type: Boolean, default: false },
})

const emit = defineEmits([
  'toggle-menu',
  'toggle-search',
  'update:query',
  'submit',
  'close',
])

const route = useRoute()
const router = useRouter()
const navItems = NAV_CATEGORIES
const searchOpen = ref(false)

const showCategoryBack = computed(
  () =>
    route.name === 'games-category' ||
    route.name === 'games-search' ||
    route.name === 'article-detail'
)

const isGamesHome = computed(() => route.name === 'games-home')

const isAllCategoriesAnchor = computed(
  () => isGamesHome.value && route.hash === '#all-categories',
)

function onAllHomeClick(event) {
  if (route.hash !== '#all-categories') return
  event.preventDefault()
  document.getElementById('all-categories')?.scrollIntoView({ behavior: 'smooth' })
}

function goBack() {
  if (window.history.length > 1) {
    router.back()
    return
  }
  if (route.name === 'article-detail') {
    router.push('/articles')
    return
  }
  router.push('/games')
}

function openSearchOverlay() {
  if (searchOpen.value) return
  searchOpen.value = true
  emit('toggle-search')
}

function onOverlayQuery(q) {
  emit('update:query', q)
}

function onSearchSubmit(q) {
  const trimmed = String(q || '').trim()
  if (!trimmed) return

  searchOpen.value = false
  emit('submit', trimmed)

  if (route.name === 'games-search') {
    router.replace({ name: 'games-search', query: { q: trimmed } })
  } else {
    router.push({ name: 'games-search', query: { q: trimmed } })
  }
}

function isActive(item) {
  if (item.id === 'articles') return route.path.startsWith('/articles')
  if (item.id === 'home') return route.path === '/games' && !route.params.type
  if (item.id === 'all') return false
  return route.params.type === item.id
}
</script>

<style scoped>
.site-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 200;
  background: var(--header-bg);
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  padding-top: var(--safe-top);
}

.header-pc {
  display: none;
  align-items: center;
  justify-content: space-between;
  max-width: var(--max-width);
  margin: 0 auto;
  height: var(--header-h-desktop);
  padding: 0 20px;
}

.header-mobile {
  display: block;
}

.header-mobile .top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: var(--header-h-mobile);
  gap: 10px;
  padding: 0 max(12px, env(safe-area-inset-right, 0px))
    0 max(12px, env(safe-area-inset-left, 0px));
}

.left {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-shrink: 0;
}

.logo-link {
  display: flex;
  align-items: center;
  line-height: 0;
}

.icon-btn {
  color: var(--accent);
  padding: 4px;
  display: flex;
  align-items: center;
  border-radius: 8px;
}

.icon-btn:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.back-btn {
  flex-shrink: 0;
}

.search-trigger {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 46px;
  height: 46px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.12);
  color: #fff;
  flex-shrink: 0;
  transition: background 0.2s, box-shadow 0.2s;
}

.search-trigger:hover {
  background: rgba(255, 255, 255, 0.2);
}

.search-trigger:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
  box-shadow: 0 0 0 2px rgba(66, 205, 119, 0.35);
}

.icon-spacer {
  width: 30px;
  flex-shrink: 0;
}

.mobile-header-actions {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}

.articles-shortcut {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: var(--touch-target-min);
  height: var(--touch-target-min);
  border-radius: 10px;
  color: var(--accent);
  background: rgba(121, 220, 144, 0.12);
  border: 1px solid rgba(54, 218, 84, 0.35);
  transition:
    background 0.2s,
    border-color 0.2s;
}

.articles-shortcut:hover {
  background: rgba(60, 213, 46, 0.22);
  border-color: var(--accent);
}

.articles-shortcut:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.center {
  flex: 1;
  display: flex;
  justify-content: center;
  min-width: 0;
}

.logo-img {
  display: block;
  height: 46px;
  width: auto;
  max-width: min(187px, 50vw);
  object-fit: contain;
}

.logo-img.mobile {
  height: 32px;
  max-width: min(130px, 62vw);
}

.nav {
  display: flex;
  align-items: center;
  flex: 1;
  justify-content: center;
  min-width: 0;
  gap: 8px;
}

.nav-item {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 90px;
  height: 100%;
}

.nav-item::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 0;
  transform: translateY(-50%);
  width: 100%;
  height: 35px;
  border-radius: 35px;
  background: var(--bg);
  border: 2px solid var(--border-strong);
  z-index: 1;
}

.nav-item.active::after {
  background: linear-gradient(135deg, var(--loot-green), var(--accent));
  border-color: transparent;
}

.nav-item a,
.nav-item button {
  position: relative;
  z-index: 2;
  color: var(--text);
  font-family: var(--font-display);
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 0.01em;
  line-height: 35px;
  padding: 0 12px;
}

.right {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-left: 24px;
  flex-shrink: 0;
}

@media (min-width: 1024px) {
  .header-pc {
    display: flex;
  }

  .header-mobile {
    display: none;
  }
}
</style>
