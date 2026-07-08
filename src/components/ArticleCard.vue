<template>
  <router-link :to="articleRoute(article)" class="article-card">
    <div class="article-thumb">
      <img
        v-if="coverSrc && !coverFailed"
        :src="coverSrc"
        :alt="article.title"
        class="article-img"
        :class="{ 'article-img--icon': isCategoryIcon }"
        loading="lazy"
        @error="coverFailed = true"
      />
      <div
        v-if="!coverSrc || coverFailed"
        class="article-img-fallback"
        :style="fallbackStyle"
        aria-hidden="true"
      >
        <span class="fallback-letter">{{ fallbackLetter }}</span>
      </div>
    </div>
    <div class="article-body">
      <div class="article-meta-row">
        <span v-if="categoryLabel" class="article-category">{{ categoryLabel }}</span>
        <span class="article-reading">{{ readingLabel }}</span>
      </div>
      <h3 class="article-title">{{ article.title }}</h3>
      <p class="article-excerpt">{{ article.excerpt }}</p>
      <time class="article-date" :datetime="article.publishedAt">{{
        dateLine
      }}</time>
    </div>
  </router-link>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import {
  articleRoute,
  articleCoverUrl,
  articleCoverIsIcon,
  articleCategoryLabel,
  articleReadingLabel,
  articleDateLine,
} from '@/utils/articles.js'

const props = defineProps({
  article: { type: Object, required: true },
  compact: { type: Boolean, default: false },
})

const coverFailed = ref(false)

const coverSrc = computed(() => articleCoverUrl(props.article))

watch(
  () => props.article?.slug,
  () => {
    coverFailed.value = false
  }
)

const isCategoryIcon = computed(() => articleCoverIsIcon(coverSrc.value))

const fallbackLetter = computed(() =>
  (props.article.title || 'A').charAt(0).toUpperCase()
)

const fallbackStyle = {
  background: 'linear-gradient(135deg, hsl(28 45% 28%), hsl(28 55% 18%))',
}

const categoryLabel = computed(() => articleCategoryLabel(props.article))

const readingLabel = computed(() => articleReadingLabel(props.article))

const dateLine = computed(() =>
  articleDateLine(props.article, { month: 'short' })
)
</script>

<style scoped>
.article-card {
  display: flex;
  gap: 16px;
  align-items: stretch;
  background: var(--bg-elevated);
  border-radius: var(--radius-lg);
  overflow: hidden;
  padding: 14px;
  min-width: 0;
  border: 1px solid var(--border-subtle);
  transition:
    transform 0.2s,
    box-shadow 0.2s,
    border-color 0.2s;
}

.article-card:hover {
  background: var(--bg-elevated);
  border-color: rgba(var(--accent-rgb), 0.2);
  box-shadow: var(--shadow-sm);
  transform: translateY(-2px);
}

.article-card:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.article-thumb {
  flex: 0 0 120px;
  width: 120px;
  border-radius: 10px;
  overflow: hidden;
  background: var(--bg-card);
}

.article-img {
  width: 100%;
  height: 100%;
  min-height: 88px;
  object-fit: cover;
  display: block;
}

.article-img--icon {
  object-fit: contain;
  padding: 20px;
  background: linear-gradient(135deg, var(--bg-elevated), var(--bg-card));
}

.article-img-fallback {
  width: 100%;
  min-height: 88px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.fallback-letter {
  font-family: var(--font-serif);
  font-size: 36px;
  color: var(--text-secondary);
}

.article-body {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.article-meta-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.article-category {
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--loot-green);
}

.article-reading {
  font-size: 12px;
  color: var(--text-muted);
}

.article-title {
  font-family: var(--font-display);
  font-size: 16px;
  font-weight: 600;
  line-height: 1.35;
  letter-spacing: -0.01em;
  color: var(--text);
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.article-excerpt {
  font-family: var(--font-editorial);
  font-size: 13px;
  line-height: 1.5;
  color: var(--text-muted);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  flex: 1;
}

.article-date {
  font-size: 12px;
  color: var(--text-faint);
}

@media (max-width: 768px) {
  .article-card {
    flex-direction: column;
    padding: 0;
  }

  .article-thumb {
    flex: none;
    width: 100%;
    border-radius: 14px 14px 0 0;
  }

  .article-img,
  .article-img-fallback {
    min-height: 140px;
    aspect-ratio: 16 / 9;
  }

  .article-body {
    padding: 12px 14px 14px;
  }

  .article-title {
    font-size: 15px;
    -webkit-line-clamp: 2;
  }
}
</style>
