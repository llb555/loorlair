<template>
  <div class="page-shell legal-page">
    <GamesNavbar
      v-model:query="searchDraft"
      @toggle-menu="menuOpen = true"
      @close="clearSearch"
    />

    <SideMenu
      :open="menuOpen"
      :categories="menuCategories"
      active-category="home"
      @close="menuOpen = false"
    />

    <main id="main-content" class="page-main legal-main page-content page-main--narrow" tabindex="-1">
      <article class="legal-article surface-card">
        <h1 class="legal-title">{{ page.title }}</h1>
        <p class="legal-updated">Last updated: {{ page.updated }}</p>

        <section
          v-for="(section, i) in page.sections"
          :key="i"
          class="legal-section"
        >
          <h2 v-if="section.heading">{{ section.heading }}</h2>
          <p v-for="(para, j) in section.paragraphs" :key="j">{{ para }}</p>
        </section>

        <router-link to="/games" class="back-link">← Back to Home</router-link>
      </article>
    </main>

    <AppFooter />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { sideMenuCategories } from '@/utils/games.js'

const menuCategories = sideMenuCategories()
import { LEGAL_PAGES } from '@/content/legalPages.js'
import GamesNavbar from '@/components/GamesNavbar.vue'
import SideMenu from '@/components/SideMenu.vue'
import AppFooter from '@/components/AppFooter.vue'

const props = defineProps({
  pageKey: {
    type: String,
    required: true,
    validator: (v) => Object.prototype.hasOwnProperty.call(LEGAL_PAGES, v),
  },
})

const menuOpen = ref(false)
const searchDraft = ref('')

const page = computed(() => LEGAL_PAGES[props.pageKey])

function clearSearch() {
  searchDraft.value = ''
}
</script>

<style scoped>
.legal-page {
  padding-top: calc(var(--header-h-mobile) + var(--safe-top));
}

.legal-main {
  flex: 1;
  padding: 24px var(--page-pad-x) 48px;
}

.legal-article {
  padding: 44px 40px;
}

.legal-title {
  font-family: var(--font-serif);
  font-size: clamp(30px, 4.5vw, 40px);
  font-weight: 400;
  line-height: 1.15;
  letter-spacing: -0.02em;
  margin-bottom: 8px;
}

.legal-updated {
  font-family: var(--font-mono);
  color: var(--text-muted);
  font-size: 12px;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  margin-bottom: 36px;
}

.legal-section {
  margin-bottom: 28px;
}

.legal-section h2 {
  font-family: var(--font-display);
  font-size: 18px;
  font-weight: 700;
  letter-spacing: -0.02em;
  margin-bottom: 12px;
  color: var(--text);
}

.legal-section p {
  font-family: var(--font-editorial);
  font-size: 16px;
  line-height: 1.75;
  color: var(--text-secondary);
  margin-bottom: 14px;
}

.legal-section p:last-child {
  margin-bottom: 0;
}

.back-link {
  display: inline-block;
  margin-top: 32px;
  font-size: 14px;
  font-weight: 600;
  color: var(--accent);
  transition: opacity 0.2s;
}

.back-link:hover {
  opacity: 0.85;
}

@media (min-width: 1024px) {
  .legal-page {
    padding-top: var(--header-h-desktop);
  }
}

@media (max-width: 768px) {
  .legal-main {
    padding: 8px max(12px, env(safe-area-inset-right, 0px))
      max(32px, env(safe-area-inset-bottom, 0px))
      max(12px, env(safe-area-inset-left, 0px));
  }

  .legal-article {
    padding: 22px 16px;
  }

  .back-link {
    min-height: var(--touch-target-min);
    display: inline-flex;
    align-items: center;
  }
}
</style>
