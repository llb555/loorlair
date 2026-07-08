<template>
  <router-link
    :to="articleRoute(article)"
    class="sidebar-article"
    :aria-label="`Read article: ${article.title}`"
  >
    <div class="sidebar-article-thumb">
      <img
        v-if="coverSrc && !coverFailed"
        :src="coverSrc"
        :alt="article.coverAlt || article.title"
        class="sidebar-article-img"
        :class="{ 'sidebar-article-img--icon': isCoverIcon }"
        loading="lazy"
        @error="coverFailed = true"
      />
      <div
        v-else
        class="sidebar-article-fallback"
        aria-hidden="true"
      >
        <span>{{ fallbackLetter }}</span>
      </div>
    </div>
    <div class="sidebar-article-body">
      <div class="sidebar-article-meta">
        <span v-if="categoryLabel" class="sidebar-article-category">{{ categoryLabel }}</span>
        <span class="sidebar-article-reading">{{ readingLabel }}</span>
      </div>
      <h3 class="sidebar-article-title">{{ article.title }}</h3>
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
} from '@/utils/articles.js'

const props = defineProps({
  article: { type: Object, required: true },
})

const coverFailed = ref(false)

const coverSrc = computed(() => articleCoverUrl(props.article))
const isCoverIcon = computed(() => articleCoverIsIcon(coverSrc.value))
const categoryLabel = computed(() => articleCategoryLabel(props.article))
const readingLabel = computed(() => articleReadingLabel(props.article))
const fallbackLetter = computed(() =>
  (props.article.title || 'A').charAt(0).toUpperCase()
)

watch(
  () => props.article?.slug,
  () => {
    coverFailed.value = false
  }
)
</script>

<style scoped>
.sidebar-article {
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
  padding: 10px;
  background: var(--bg-elevated);
  border-radius: 14px;
  color: inherit;
  text-decoration: none;
  transition: background 0.2s;
}

.sidebar-article:hover {
  background: var(--bg-muted);
}

.sidebar-article:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.sidebar-article-thumb {
  width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: 10px;
  overflow: hidden;
  background: var(--bg-card);
}

.sidebar-article-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.sidebar-article-img--icon {
  object-fit: contain;
  padding: 16px;
  background: linear-gradient(135deg, var(--bg-elevated), var(--bg-card));
}

.sidebar-article-fallback {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, hsl(28 45% 28%), hsl(28 55% 18%));
}

.sidebar-article-fallback span {
  font-family: var(--font-serif);
  font-size: 32px;
  color: var(--text-secondary);
}

.sidebar-article-body {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
}

.sidebar-article-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.sidebar-article-category {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--accent);
}

.sidebar-article-reading {
  font-size: 11px;
  color: var(--text-muted);
}

.sidebar-article-title {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  line-height: 1.35;
  color: var(--text);
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
