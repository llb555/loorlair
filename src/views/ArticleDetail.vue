<template>
  <div class="page-shell article-detail-page">
    <GamesNavbar
      v-model:query="searchDraft"
      @close="clearSearch"
    />

    <main
      v-if="article"
      id="main-content"
      class="page-main article-main page-content page-main--editorial"
      tabindex="-1"
    >
      <nav class="article-breadcrumb" aria-label="Breadcrumb">
        <router-link to="/articles">Articles</router-link>
        <span aria-hidden="true">/</span>
        <span class="current truncate">{{ article.title }}</span>
      </nav>

      <article class="article-content">
        <header class="article-header">
          <div class="article-meta-row">
            <div class="article-meta-tags">
              <router-link
                v-if="categoryLabel"
                :to="{ name: 'article-list', query: { category: article.category } }"
                class="article-category"
              >
                {{ categoryLabel }}
              </router-link>
              <time class="article-date" :datetime="article.publishedAt">{{
                publishedLabel
              }}</time>
              <time
                v-if="showUpdatedDate"
                class="article-date article-date--updated"
                :datetime="article.updatedAt"
              >
                Updated {{ updatedLabel }}
              </time>
              <span class="article-reading">{{ readingLabel }}</span>
            </div>
            <ShareActions
              v-bind="articleShare"
              class="article-share"
              group-label="Share this article"
            />
          </div>
          <p v-if="article.author" class="article-byline">By {{ article.author }}</p>
          <h1 class="article-title">{{ article.title }}</h1>
          <p class="article-lead">{{ article.excerpt }}</p>
        </header>

        <figure v-if="coverSrc && !coverFailed" class="article-hero">
          <img
            :src="coverSrc"
            :alt="article.coverAlt || article.title"
            class="article-hero-img"
            :class="{ 'article-hero-img--icon': isCategoryIcon }"
            fetchpriority="high"
            decoding="async"
            @error="coverFailed = true"
          />
          <figcaption v-if="article.coverCredit" class="article-img-credit">
            {{ article.coverCredit }}
          </figcaption>
        </figure>

        <div class="article-layout">
          <ArticleToc
            v-if="tocItems.length"
            class="article-toc-col"
            :items="tocItems"
          />

          <div class="article-body">
          <template v-for="(section, si) in bodySections" :key="si">
            <h2
              v-if="section.heading"
              :id="tocIdForSection(si)"
              class="article-h2"
            >
              {{ section.heading }}
            </h2>
            <figure v-if="section.image && !failedSectionImages[si]" class="article-figure">
              <img
                :src="section.image"
                :alt="section.imageAlt || section.heading"
                class="article-inline-img"
                :class="{ 'article-inline-img--icon': articleCoverIsIcon(section.image) }"
                loading="lazy"
                decoding="async"
                @error="markSectionImageFailed(si)"
              />
              <figcaption v-if="section.imageCredit" class="article-img-credit">
                {{ section.imageCredit }}
              </figcaption>
            </figure>
            <p v-for="(para, pi) in section.paragraphs" :key="`${si}-${pi}`">{{ para }}</p>
            <ul v-if="section.list?.length" class="article-list">
              <li v-for="(item, li) in section.list" :key="`${si}-li-${li}`">{{ item }}</li>
            </ul>
          </template>
          </div>
        </div>

        <section class="explore-llgame surface-card surface-card--accent" aria-labelledby="explore-site-heading">
          <h2 id="explore-site-heading" class="explore-heading">Explore on {{ siteName }}</h2>
          <p class="explore-lead">
            Ready to play? Browse free HTML5 games or read more guides.
          </p>
          <div class="explore-links">
            <router-link to="/games" class="explore-link">Play games</router-link>
            <router-link to="/articles" class="explore-link">All articles</router-link>
          </div>
        </section>

        <p v-if="article.editorialNote" class="editorial-note">
          {{ article.editorialNote }}
        </p>

        <section v-if="relatedGame" class="related-game" aria-labelledby="related-game-heading">
          <h2 id="related-game-heading" class="related-heading">Play related game</h2>
          <router-link
            :to="gameDetailRoute(relatedGame)"
            class="related-game-btn"
          >
            <img
              v-if="relatedThumb"
              :src="relatedThumb"
              :alt="relatedGame.name"
              class="related-thumb"
            />
            <span class="related-name">{{ relatedGame.name }}</span>
            <span class="related-play">Play</span>
          </router-link>
        </section>

        <section
          v-if="relatedArticlesList.length"
          class="other-content"
          aria-labelledby="other-content-heading"
        >
          <h2 id="other-content-heading" class="other-content-heading">More to read</h2>
          <div class="other-content-list">
            <ArticleCard
              v-for="item in relatedArticlesList"
              :key="item.slug"
              :article="item"
            />
          </div>
          <router-link to="/articles" class="other-content-more">View all articles →</router-link>
        </section>

        <router-link v-else to="/articles" class="back-link">← All articles</router-link>
      </article>
    </main>

    <div v-else class="not-found page-content">
      <p class="not-found-title">Article not found</p>
      <router-link to="/articles" class="not-found-link">Back to Articles</router-link>
    </div>

    <AppFooter />
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import {
  findArticleBySlug,
  articleCoverUrl,
  articleCoverIsIcon,
  articleRelatedGame,
  relatedArticles,
  articleCategoryLabel,
  articleReadingLabel,
  formatArticleDate,
} from '@/utils/articles.js'
import { gameIconSrc } from '@/utils/gameImages.js'
import {
  articleSections,
  articleTableOfContents,
} from '@/utils/articleContent.js'
import { gameDetailRoute } from '@/utils/games.js'
import { articleSharePayload } from '@/utils/share.js'
import GamesNavbar from '@/components/GamesNavbar.vue'
import AppFooter from '@/components/AppFooter.vue'
import ShareActions from '@/components/ShareActions.vue'
import ArticleCard from '@/components/ArticleCard.vue'
import ArticleToc from '@/components/ArticleToc.vue'
import { SITE_NAME } from '@/config/site.js'

const siteName = SITE_NAME

const props = defineProps({
  slug: { type: String, required: true },
})

const router = useRouter()
const searchDraft = ref('')

const article = computed(() => findArticleBySlug(props.slug))

const coverFailed = ref(false)
const failedSectionImages = ref({})

const coverSrc = computed(() => articleCoverUrl(article.value))

function markSectionImageFailed(index) {
  failedSectionImages.value = { ...failedSectionImages.value, [index]: true }
}

watch(
  () => props.slug,
  () => {
    coverFailed.value = false
    failedSectionImages.value = {}
  }
)

const isCategoryIcon = computed(() => articleCoverIsIcon(coverSrc.value))

const relatedGame = computed(() => articleRelatedGame(article.value))

const bodySections = computed(() => articleSections(article.value))

const categoryLabel = computed(() =>
  article.value ? articleCategoryLabel(article.value) : ''
)

const readingLabel = computed(() =>
  article.value ? articleReadingLabel(article.value) : ''
)

const tocItems = computed(() => articleTableOfContents(article.value))

function tocIdForSection(sectionIndex) {
  const item = tocItems.value.find((t) => t.index === sectionIndex)
  return item?.id || ''
}

const relatedThumb = computed(() => {
  const g = relatedGame.value
  return g ? gameIconSrc(g, 'card') : ''
})

const publishedLabel = computed(() =>
  article.value ? formatArticleDate(article.value.publishedAt) : ''
)

const updatedLabel = computed(() =>
  article.value?.updatedAt ? formatArticleDate(article.value.updatedAt) : ''
)

const showUpdatedDate = computed(() => {
  const a = article.value
  return Boolean(a?.updatedAt && a.updatedAt !== a.publishedAt)
})

const articleShare = computed(() =>
  article.value ? articleSharePayload(article.value) : { url: '' }
)

const relatedArticlesList = computed(() =>
  article.value ? relatedArticles(article.value.slug, 4) : []
)

onMounted(() => {
  if (!article.value) {
    router.replace({ name: 'not-found' })
  }
})

function clearSearch() {
  searchDraft.value = ''
}
</script>

<style scoped>
.article-detail-page {
  padding-top: calc(var(--header-h-mobile) + var(--safe-top));
  padding-bottom: var(--safe-bottom);
}

.article-main {
  flex: 1;
  padding-bottom: 48px;
}

.article-breadcrumb {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 24px;
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--text-muted);
}

.article-breadcrumb a {
  color: var(--accent);
  flex-shrink: 0;
}

.article-breadcrumb a:hover {
  text-decoration: underline;
}

.article-breadcrumb .current {
  color: var(--text-muted);
  min-width: 0;
}

.article-header {
  margin-bottom: 24px;
}

.article-meta-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px 14px;
  margin-bottom: 8px;
  font-size: 13px;
}

.article-meta-tags {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px 14px;
  min-width: 0;
}

.article-share {
  flex-shrink: 0;
  margin-left: auto;
}

.article-date {
  color: var(--accent);
}

.article-reading {
  color: var(--text-muted);
}

.article-category {
  display: inline-flex;
  align-items: center;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  color: var(--accent);
  background: rgba(56, 167, 125, 0.12);
  border: 1px solid rgba(90, 220, 151, 0.35);
  text-decoration: none;
  transition:
    background 0.2s,
    border-color 0.2s;
}

.article-category:hover {
  background: rgba(70, 213, 111, 0.22);
  border-color: var(--accent);
}

.article-layout {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-bottom: 8px;
}

.article-toc-col {
  width: 100%;
}

@media (min-width: 960px) {
  .article-layout {
    flex-direction: row;
    align-items: flex-start;
    gap: 28px;
  }

  .article-toc-col {
    flex: 0 0 220px;
    position: sticky;
    top: calc(var(--header-h-desktop) + 16px);
  }

  .article-body {
    flex: 1;
    min-width: 0;
  }
}

.article-h2 {
  scroll-margin-top: calc(var(--header-h-mobile) + 16px);
}

@media (min-width: 1024px) {
  .article-h2 {
    scroll-margin-top: calc(var(--header-h-desktop) + 16px);
  }
}

.explore-llgame {
  margin: 28px 0;
  padding: 22px 24px;
  border-radius: var(--radius-lg);
}

.explore-heading {
  margin: 0 0 8px;
  font-family: var(--font-display);
  font-size: 20px;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--text);
}

.explore-lead {
  margin: 0 0 14px;
  font-family: var(--font-editorial);
  font-size: 15px;
  line-height: 1.6;
  color: var(--text-muted);
}

.explore-links {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.explore-link {
  display: inline-flex;
  align-items: center;
  min-height: var(--touch-target-min);
  padding: 8px 16px;
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.35);
  border: 1px solid var(--border);
  color: var(--text);
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  transition:
    background 0.2s,
    border-color 0.2s;
}

.explore-link:hover {
  border-color: var(--accent);
  background: rgba(37, 195, 126, 0.18);
}

.article-byline {
  font-size: 14px;
  color: var(--text-muted);
  margin: 0 0 12px;
}

.article-title {
  font-family: var(--font-serif);
  font-size: clamp(28px, 4.8vw, 42px);
  font-weight: 400;
  line-height: 1.18;
  letter-spacing: -0.02em;
  color: var(--text);
  margin: 0 0 16px;
}

.article-lead {
  font-family: var(--font-editorial);
  font-size: clamp(17px, 2.4vw, 20px);
  line-height: 1.65;
  color: var(--text-muted);
  margin: 0;
}

.article-hero {
  border-radius: 16px;
  overflow: hidden;
  margin-bottom: 28px;
  background: var(--bg-card);
}

.article-hero-img {
  width: 100%;
  max-height: 420px;
  object-fit: cover;
  display: block;
}

.article-hero-img--icon {
  object-fit: contain;
  max-height: 200px;
  padding: 32px;
  background: linear-gradient(135deg, var(--bg-elevated), var(--bg-card));
}

.article-figure {
  margin: 0 0 20px;
  border-radius: 12px;
  overflow: hidden;
  background: var(--bg-card);
}

.article-inline-img {
  width: 100%;
  max-height: 360px;
  object-fit: cover;
  display: block;
}

.article-inline-img--icon {
  object-fit: contain;
  max-height: 220px;
  padding: 24px;
  background: linear-gradient(135deg, var(--bg-elevated), var(--bg-card));
}

.article-img-credit {
  padding: 8px 12px;
  font-size: 11px;
  line-height: 1.4;
  color: var(--text-faint);
  background: var(--bg-card);
}

.article-date--updated {
  color: var(--text-faint);
}

.article-h2 {
  font-family: var(--font-display);
  font-size: clamp(18px, 2.5vw, 22px);
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--text);
  margin: 32px 0 14px;
  line-height: 1.3;
  padding-left: 14px;
  border-left: 3px solid var(--loot-green);
}

.article-list {
  margin: 0 0 18px;
  padding-left: 1.25rem;
  font-size: 16px;
  line-height: 1.65;
  color: var(--text-secondary);
}

.article-list li {
  margin-bottom: 10px;
}

.article-list li:last-child {
  margin-bottom: 0;
}

.article-body p {
  font-family: var(--font-editorial);
  font-size: 17px;
  line-height: 1.75;
  color: var(--text-secondary);
  margin: 0 0 20px;
}

.editorial-note {
  font-family: var(--font-editorial);
  font-size: 15px;
  line-height: 1.65;
  color: var(--text-muted);
  margin: 0 0 28px;
  padding: 16px 18px;
  border-left: 3px solid var(--accent);
  background: rgba(var(--accent-rgb), 0.04);
  border-radius: 0 10px 10px 0;
}

.related-game {
  margin: 32px 0 28px;
  padding: 20px;
  background: var(--bg-elevated);
  border-radius: 16px;
}

.related-heading {
  font-size: 16px;
  font-weight: 600;
  margin: 0 0 14px;
}

.related-game-btn {
  display: flex;
  align-items: center;
  gap: 14px;
  width: 100%;
  padding: 12px;
  border-radius: 12px;
  background: var(--bg-card);
  color: inherit;
  text-align: left;
  transition: background 0.2s;
}

.related-game-btn:hover {
  background: var(--surface-hover);
}

.related-thumb {
  width: 56px;
  height: 56px;
  border-radius: 10px;
  object-fit: cover;
  flex-shrink: 0;
}

.related-name {
  flex: 1;
  font-size: 16px;
  font-weight: 600;
  min-width: 0;
}

.related-play {
  flex-shrink: 0;
  padding: 8px 18px;
  border-radius: 999px;
  background: var(--accent);
  color: var(--text);
  font-size: 14px;
  font-weight: 600;
}

.other-content {
  margin-top: 8px;
  padding-top: 32px;
  border-top: 1px solid var(--border);
}

.other-content-heading {
  font-family: var(--font-serif);
  font-size: clamp(22px, 4vw, 28px);
  font-weight: 400;
  color: var(--text);
  margin: 0 0 20px;
  line-height: 1.25;
}

.other-content-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.other-content-more {
  display: inline-block;
  margin-top: 20px;
  color: var(--accent);
  font-size: 14px;
  font-weight: 600;
}

.other-content-more:hover {
  text-decoration: underline;
}

.back-link {
  display: inline-block;
  color: var(--accent);
  font-size: 15px;
  font-weight: 500;
}

.back-link:hover {
  text-decoration: underline;
}

.not-found {
  flex: 1;
  text-align: center;
  padding: 80px 20px;
}

.not-found-title {
  font-size: 22px;
  margin-bottom: 16px;
}

.not-found-link {
  color: var(--accent);
}

@media (max-width: 768px) {
  .article-main {
    padding-bottom: max(32px, var(--safe-bottom));
  }

  .article-title {
    font-size: clamp(22px, 5.5vw, 30px);
  }

  .article-lead {
    font-size: 16px;
  }

  .article-body p {
    font-size: 15px;
  }

  .article-breadcrumb {
    font-size: 12px;
  }
}

@media (min-width: 1024px) {
  .article-detail-page {
    padding-top: var(--header-h-desktop);
  }
}
</style>
