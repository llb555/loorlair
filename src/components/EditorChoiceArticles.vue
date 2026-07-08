<template>
  <section
    id="home-articles"
    class="articles-section"
    :class="{ 'articles-section--embedded': embedded }"
    aria-labelledby="editor-articles-heading"
  >
    <div class="articles-shell surface-card" :class="{ 'surface-card--accent': embedded }">
      <div class="articles-header">
        <router-link to="/articles" class="articles-title-link">
          <SectionTitle
            id="editor-articles-heading"
            :title="HOME_ARTICLES_SECTION_TITLE"
            serif
          />
          <p class="articles-tagline">
            {{ HOME_ARTICLES_SECTION_TAGLINE }}
          </p>
        </router-link>
        <router-link to="/articles" class="articles-view-all">
          View all articles
          <span class="articles-view-all-arrow" aria-hidden="true">→</span>
        </router-link>
      </div>

      <div class="articles-scroll">
        <div class="articles-grid">
          <ArticleCard
            v-for="item in articles"
            :key="item.slug"
            :article="item"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import {
  HOME_ARTICLES_SECTION_TITLE,
  HOME_ARTICLES_SECTION_TAGLINE,
} from '@/config/site.js'
import SectionTitle from './SectionTitle.vue'
import ArticleCard from './ArticleCard.vue'

defineProps({
  articles: { type: Array, default: () => [] },
  /** Inside home bento — no outer card chrome (parent provides frame). */
  embedded: { type: Boolean, default: false },
})
</script>

<style scoped>
.articles-section {
  margin-top: 8px;
  width: 100%;
  min-width: 0;
}

.articles-section--embedded {
  margin-top: 0;
}

.articles-shell {
  padding: 22px 20px 20px;
}

.articles-shell--embedded {
  padding: 22px 20px 20px;
}

.articles-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 16px;
}

.articles-title-link {
  flex: 1;
  min-width: 0;
  color: inherit;
  text-decoration: none;
  border-radius: 8px;
  transition: opacity 0.2s;
}

.articles-title-link:hover {
  opacity: 0.92;
}

.articles-title-link:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 4px;
}

.articles-title-link :deep(.section-title-wrap) {
  margin-bottom: 8px;
  background: none;
  border: none;
  padding-bottom: 0;
}

.articles-title-link :deep(.section-title) {
  text-align: left;
  padding-bottom: 0;
  font-size: clamp(22px, 3.5vw, 30px);
  color: var(--text);
}

.articles-tagline {
  margin: 0;
  padding: 0 4px;
  font-family: var(--font-editorial);
  font-size: 15px;
  line-height: 1.55;
  color: var(--text-muted);
  max-width: 36rem;
}

.articles-view-all {
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: 4px;
  padding: 10px 20px;
  border-radius: 999px;
  background: var(--text);
  color: #fff;
  font-family: var(--font-display);
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.02em;
  text-decoration: none;
  transition:
    filter 0.2s,
    transform 0.2s;
  white-space: nowrap;
}

.articles-view-all:hover {
  filter: brightness(1.08);
  transform: translateY(-1px);
}

.articles-view-all:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.articles-view-all-arrow {
  font-size: 1.1em;
}

.articles-scroll {
  min-width: 0;
  margin: 0 -4px;
  padding: 4px;
}

.articles-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

@media (max-width: 900px) {
  .articles-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}

@media (max-width: 768px) {
  .articles-shell {
    padding: 16px 14px 14px;
    border-radius: 16px;
  }

  .articles-header {
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
  }

  .articles-view-all {
    width: 100%;
    justify-content: center;
    min-height: var(--touch-target-min);
    margin-top: 0;
  }

  .articles-scroll {
    margin: 0 -14px;
    padding: 0 14px 4px;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    scroll-snap-type: x mandatory;
    scrollbar-width: thin;
  }

  .articles-grid {
    display: flex;
    flex-direction: row;
    gap: 12px;
    width: max-content;
    max-width: none;
    padding-bottom: 4px;
  }

  .articles-grid :deep(.article-card) {
    flex: 0 0 min(88vw, 320px);
    scroll-snap-align: start;
  }
}

@media (min-width: 1200px) {
  .articles-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
