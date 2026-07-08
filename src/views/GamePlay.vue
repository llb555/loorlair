<template>
  <div class="page-shell page-shell--plain game-detail-page">
    <header class="detail-header" role="banner">
      <button type="button" class="back-btn" aria-label="Back" @click="goBack">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>
      <h1 v-if="game" id="game-hero-title" class="header-title">{{ game.name }}</h1>
      <ShareActions
        v-if="game"
        v-bind="gameShare"
        class="header-share"
        group-label="Share this game"
      />
    </header>

    <div v-if="!game" class="state-block page-content">
      <p class="state-block__title">Game not found</p>
      <p class="state-block__msg">This game may have been removed or the link is incorrect.</p>
      <div class="btn-row" style="justify-content: center">
        <router-link to="/games" class="btn btn-primary">Browse Games</router-link>
        <button type="button" class="btn btn-secondary" @click="goBack">Go back</button>
      </div>
    </div>

    <div v-else id="main-content" class="page-main detail-body page-content" tabindex="-1">
      <nav class="detail-breadcrumb" aria-label="Breadcrumb">
        <router-link to="/games" class="breadcrumb-link">Games</router-link>
        <span class="breadcrumb-sep" aria-hidden="true">/</span>
        <router-link v-if="categoryName" :to="categoryRoute" class="breadcrumb-link">
          {{ categoryName }}
        </router-link>
        <span v-if="categoryName" class="breadcrumb-sep" aria-hidden="true">/</span>
        <span class="breadcrumb-current" aria-current="page">{{ game.name }}</span>
      </nav>

      <div class="split-layout detail-layout">
        <div class="main-col">
          <CasinoEntertainmentNotice v-if="showCasinoDisclaimer" />

          <GamePreviewCard
            :game="game"
            title-id="game-hero-title"
            :show-title="false"
            :paused="isPlaying"
            @play="startPlay"
          />

          <div class="meta-chips" role="list" aria-label="Game info">
            <router-link
              v-if="categoryName"
              :to="categoryRoute"
              class="meta-chip meta-chip--link"
              role="listitem"
            >
              {{ categoryName }}
            </router-link>
            <span class="meta-chip" role="listitem">Free</span>
            <span class="meta-chip" role="listitem">Browser</span>
            <span v-if="game.Rating" class="meta-chip meta-chip--rating" role="listitem">
              ★ {{ game.Rating }}
              <span v-if="game.Votes" class="meta-chip__votes">{{ game.Votes }} votes</span>
            </span>
          </div>

          <dl v-if="gameFacts.length" class="facts-grid surface-card">
            <template v-for="fact in gameFacts" :key="fact.label">
              <dt class="facts-label">{{ fact.label }}</dt>
              <dd class="facts-value">{{ fact.value }}</dd>
            </template>
          </dl>

          <div v-if="gameTags.length" class="tag-row">
            <span v-for="tag in gameTags" :key="tag" class="tag-pill">{{ tag }}</span>
          </div>

          <section v-if="showLegacyDesc" class="about-section surface-card">
            <h2 class="about-heading">About this game</h2>
            <div class="game-desc-html" v-html="game.desc" />
          </section>

          <section v-else-if="showShortDescription" class="about-section surface-card">
            <h2 class="about-heading">About this game</h2>
            <p class="about-body editorial-text">{{ game.description }}</p>
          </section>

          <section
            v-if="editorialContent"
            class="editorial-overview surface-card"
            aria-labelledby="editorial-overview-heading"
          >
            <div class="section-header">
              <p class="section-kicker">Editorial review</p>
              <h2 id="editorial-overview-heading" class="about-heading">Original page review</h2>
            </div>
            <p class="editorial-lede">{{ editorialContent.quickVerdict }}</p>
            <p v-if="editorialContent.shortTake" class="editorial-body editorial-body--lead">
              {{ editorialContent.shortTake }}
            </p>
          </section>

          <section
            v-if="editorialGallery.length"
            class="gallery-section surface-card"
            aria-labelledby="gallery-heading"
          >
            <div class="section-header">
              <p class="section-kicker">Original captures</p>
              <h2 id="gallery-heading" class="about-heading">Screenshots from this hosted build</h2>
            </div>
            <div class="gallery-grid">
              <figure v-for="item in editorialGallery" :key="item.src" class="gallery-card">
                <img :src="item.src" :alt="item.alt" class="gallery-image" loading="lazy" decoding="async" />
                <figcaption class="gallery-caption">{{ item.caption }}</figcaption>
              </figure>
            </div>
          </section>

          <section
            v-if="editorialHighlights.length"
            class="highlights-grid"
            aria-label="Gameplay review highlights"
          >
            <article
              v-for="highlight in editorialHighlights"
              :key="highlight.title"
              class="highlight-card surface-card"
            >
              <h2 class="highlight-title">{{ highlight.title }}</h2>
              <p class="highlight-copy">{{ highlight.copy }}</p>
            </article>
          </section>

          <section
            v-if="editorialSections.length"
            class="deep-dive-section surface-card"
            aria-labelledby="deep-dive-heading"
          >
            <div class="section-header">
              <p class="section-kicker">Deep dive</p>
              <h2 id="deep-dive-heading" class="about-heading">What stands out in the retained version</h2>
            </div>
            <div class="deep-dive-list">
              <section v-for="section in editorialSections" :key="section.heading" class="deep-dive-item">
                <h3 class="deep-dive-title">{{ section.heading }}</h3>
                <p v-for="(para, index) in section.paragraphs" :key="`${section.heading}-${index}`" class="deep-dive-copy">
                  {{ para }}
                </p>
              </section>
            </div>
          </section>

          <section
            v-if="editorialFaq.length"
            class="faq-section surface-card"
            aria-labelledby="faq-heading"
          >
            <div class="section-header">
              <p class="section-kicker">Player questions</p>
              <h2 id="faq-heading" class="about-heading">FAQ</h2>
            </div>
            <div class="faq-list">
              <details v-for="item in editorialFaq" :key="item.q" class="faq-item">
                <summary class="faq-question">{{ item.q }}</summary>
                <p class="faq-answer">{{ item.a }}</p>
              </details>
            </div>
          </section>

          <section
            v-if="sourceDetails.length"
            class="source-section surface-card"
            aria-labelledby="source-heading"
          >
            <div class="section-header">
              <p class="section-kicker">Source and rights</p>
              <h2 id="source-heading" class="about-heading">Hosted-build disclosure</h2>
            </div>
            <ul class="detail-list">
              <li v-for="item in sourceDetails" :key="item">{{ item }}</li>
            </ul>
          </section>

          <section class="play-cta surface-card">
            <div class="play-cta__copy">
              <h2 class="play-cta__title">Ready to play?</h2>
              <p class="play-cta__text">Runs in your browser — no download required.</p>
            </div>
            <button type="button" class="btn btn-primary play-cta__btn" @click="startPlay">
              Play now
            </button>
          </section>

          <section class="related-section section-band">
            <h2 class="section-band__label">More like this</h2>
            <p class="section-band__hint">Similar picks from the same genre and tags.</p>
            <div class="content-grid content-grid--3 related-grid">
              <RelatedGameCard
                v-for="item in related"
                :key="'rel-' + item.name"
                :game="item"
              />
            </div>
          </section>
        </div>

        <aside class="sidebar surface-card">
          <h2 class="sidebar-heading">From the blog</h2>
          <p class="sidebar-lead editorial-text">Guides and reads while you take a break.</p>
          <div class="sidebar-list">
            <SidebarArticleItem
              v-for="item in sidebarArticles"
              :key="'art-' + item.slug"
              :article="item"
            />
          </div>
          <router-link to="/articles" class="sidebar-more btn btn-ghost">View all articles →</router-link>
        </aside>
      </div>
    </div>

    <AppFooter />

    <GameIframeOverlay
      v-if="isPlaying && embedUrl"
      :url="embedUrl"
      :title="game?.name"
      :horizontal="isLandscapeGame"
      :show-casino-notice="showCasinoDisclaimer"
      @close="isPlaying = false"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, nextTick, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import {
  findGameByPath,
  getGameEmbedUrl,
  relatedGames,
  gamesData,
  isCasinoStyleGame,
  categoryLabel,
} from '@/utils/games.js'
import { sidebarArticlesForGame } from '@/utils/articles.js'
import { isHorizontalGame } from '@/utils/a11y.js'
import CasinoEntertainmentNotice from '@/components/CasinoEntertainmentNotice.vue'
import GamePreviewCard from '@/components/GamePreviewCard.vue'
import SidebarArticleItem from '@/components/SidebarArticleItem.vue'
import RelatedGameCard from '@/components/RelatedGameCard.vue'
import GameIframeOverlay from '@/components/GameIframeOverlay.vue'
import ShareActions from '@/components/ShareActions.vue'
import AppFooter from '@/components/AppFooter.vue'
import { gameSharePayload } from '@/utils/share.js'
import { retainedGameEditorialFor } from '../../data/retainedGameEditorial.js'
import { isTemplateGameDesc } from '@/utils/gameContent.js'

const props = defineProps({
  path: { type: String, required: true },
})

const router = useRouter()
const route = useRoute()
const isPlaying = ref(false)

function scrollDetailToTop() {
  window.scrollTo(0, 0)
}

const game = computed(() => findGameByPath(props.path))
const isLandscapeGame = computed(() => isHorizontalGame(game.value))

onMounted(() => {
  scrollDetailToTop()
  nextTick(scrollDetailToTop)
  if (!game.value) {
    router.replace({ name: 'not-found' })
  }
})

watch(
  () => route.params.path,
  () => {
    scrollDetailToTop()
    nextTick(scrollDetailToTop)
  },
)

const embedUrl = computed(() => (game.value ? getGameEmbedUrl(game.value.src) : ''))
const sidebarArticles = computed(() => sidebarArticlesForGame(game.value, 5))
const related = computed(() => relatedGames(game.value, gamesData, 6))

const gameShare = computed(() =>
  game.value ? gameSharePayload(game.value) : { url: '' }
)

const showCasinoDisclaimer = computed(() => isCasinoStyleGame(game.value))

const categoryId = computed(() => game.value?.type?.toLowerCase() || '')

const categoryRoute = computed(() =>
  categoryId.value
    ? { name: 'games-category', params: { type: categoryId.value } }
    : { path: '/games' },
)

const categoryName = computed(() =>
  categoryId.value ? categoryLabel(categoryId.value) : game.value?.type || '',
)

const gameTags = computed(() => {
  if (!game.value?.tag) return []
  return game.value.tag.split(',').map((t) => t.trim()).filter(Boolean)
})

const gameFacts = computed(() => {
  const g = game.value
  if (!g) return []
  const facts = []
  if (g.Developer) facts.push({ label: 'Developer', value: g.Developer })
  if (g.Released) facts.push({ label: 'Released', value: g.Released })
  if (g.LastUpdated && g.LastUpdated !== g.Released) {
    facts.push({ label: 'Updated', value: g.LastUpdated })
  }
  if (g.Technology) facts.push({ label: 'Technology', value: g.Technology })
  if (g.Platforms) facts.push({ label: 'Platforms', value: g.Platforms })
  return facts
})

const editorialContent = computed(() => (game.value ? retainedGameEditorialFor(game.value.src) : null))

const showLegacyDesc = computed(
  () => Boolean(game.value?.desc && !editorialContent.value && !isTemplateGameDesc(game.value.desc))
)

const showShortDescription = computed(
  () => Boolean(game.value?.description && !editorialContent.value && !showLegacyDesc.value)
)

const editorialGallery = computed(() => editorialContent.value?.gallery || [])

const editorialSections = computed(() => editorialContent.value?.sections || [])

const editorialFaq = computed(() => editorialContent.value?.faq || [])

const sourceDetails = computed(() => editorialContent.value?.sourceDetails || [])

const editorialHighlights = computed(() => {
  const content = editorialContent.value
  if (!content) return []
  return [
    { title: 'Controls and feel', copy: content.controls?.join(' ') || '' },
    { title: 'Best for', copy: content.bestFor?.join(' ') || '' },
    { title: 'Main challenge', copy: content.challenge || '' },
    { title: 'Practical tips', copy: content.tips?.join(' ') || '' },
    { title: 'What works', copy: content.pros?.join(' ') || '' },
    { title: 'Watch-outs', copy: content.cons?.join(' ') || '' },
  ].filter((item) => item.copy)
})

function startPlay() {
  if (!game.value) return
  isPlaying.value = true
}

function goBack() {
  if (isPlaying.value) {
    isPlaying.value = false
    return
  }
  if (window.history.length > 1) {
    router.back()
  } else {
    router.push('/games')
  }
}
</script>

<style scoped>
.detail-header {
  position: sticky;
  top: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: calc(56px + var(--safe-top));
  padding: calc(10px + var(--safe-top)) 56px 10px;
  background: var(--header-bg);
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}

.back-btn {
  position: absolute;
  left: max(16px, env(safe-area-inset-left, 0px));
  color: var(--loot-green);
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: var(--touch-target-min);
  min-height: var(--touch-target-min);
  border-radius: 10px;
}

.back-btn:hover {
  background: rgba(255, 255, 255, 0.06);
}

.header-title {
  font-family: var(--font-display);
  font-size: clamp(17px, 3vw, 22px);
  font-weight: 600;
  letter-spacing: -0.02em;
  text-align: center;
  line-height: 1.3;
  color: #fff;
  max-width: calc(100% - 112px);
  padding: 0 8px;
}

.header-share {
  position: absolute;
  right: max(12px, env(safe-area-inset-right, 0px));
  top: 50%;
  transform: translateY(-50%);
}

.detail-body {
  padding-top: 20px;
  padding-bottom: 48px;
}

.detail-breadcrumb {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin-bottom: 20px;
  font-family: var(--font-mono);
  font-size: 12px;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.breadcrumb-link {
  color: var(--text-muted);
  text-decoration: none;
  transition: color 0.15s;
}

.breadcrumb-link:hover {
  color: var(--text);
}

.breadcrumb-sep {
  color: var(--border-strong);
  user-select: none;
}

.breadcrumb-current {
  color: var(--text);
  font-weight: 600;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.main-col {
  display: flex;
  flex-direction: column;
  gap: 20px;
  min-width: 0;
}

.meta-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.meta-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  border: 1px solid var(--border-subtle);
  border-radius: 999px;
  background: var(--surface);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--text-secondary);
  line-height: 1.2;
}

.meta-chip--link {
  text-decoration: none;
  color: var(--text);
  border-color: var(--text);
  transition: background 0.15s, color 0.15s;
}

.meta-chip--link:hover {
  background: var(--text);
  color: #fff;
}

.meta-chip--rating {
  color: var(--text);
  border-color: var(--border-strong);
}

.meta-chip__votes {
  font-weight: 500;
  color: var(--text-muted);
  text-transform: none;
  letter-spacing: 0;
}

.facts-grid {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 10px 20px;
  padding: 22px 24px;
  margin: 0;
}

.facts-label {
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--text-muted);
  margin: 0;
}

.facts-value {
  font-family: var(--font-editorial);
  font-size: 15px;
  line-height: 1.5;
  color: var(--text);
  margin: 0;
}

.tag-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tag-pill {
  padding: 5px 12px;
  border-radius: 6px;
  background: var(--surface-muted, #f0f0f0);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.03em;
  color: var(--text-secondary);
}

.about-section {
  padding: 28px 32px;
  color: var(--text);
}

.about-heading {
  font-family: var(--font-display);
  font-size: clamp(20px, 3vw, 24px);
  font-weight: 700;
  letter-spacing: -0.02em;
  margin: 0 0 16px;
  color: var(--text);
}

.about-body {
  margin: 0;
  color: var(--text-secondary);
  font-size: 16px;
  line-height: 1.7;
}

.editorial-overview,
.gallery-section,
.deep-dive-section,
.faq-section,
.source-section {
  padding: 28px 32px;
}

.section-header {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 18px;
}

.section-kicker {
  margin: 0;
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-muted);
}

.editorial-lede {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(22px, 3.6vw, 30px);
  line-height: 1.35;
  letter-spacing: -0.02em;
  color: var(--text);
}

.editorial-body {
  margin: 16px 0 0;
  font-family: var(--font-editorial);
  font-size: 16px;
  line-height: 1.75;
  color: var(--text-secondary);
}

.editorial-body--lead {
  max-width: 70ch;
}

.gallery-grid {
  display: grid;
  gap: 18px;
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.gallery-card {
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.gallery-image {
  width: 100%;
  border-radius: 18px;
  border: 1px solid var(--border-subtle);
  background: #faf8f2;
  box-shadow: var(--shadow-sm);
}

.gallery-caption {
  margin: 0;
  font-family: var(--font-editorial);
  font-size: 14px;
  line-height: 1.6;
  color: var(--text-muted);
}

.highlights-grid {
  display: grid;
  gap: 14px;
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.highlight-card {
  padding: 22px 24px;
}

.highlight-title,
.deep-dive-title {
  margin: 0 0 10px;
  font-family: var(--font-display);
  font-size: 18px;
  line-height: 1.35;
  color: var(--text);
}

.highlight-copy,
.deep-dive-copy,
.faq-answer {
  margin: 0;
  font-family: var(--font-editorial);
  font-size: 15px;
  line-height: 1.7;
  color: var(--text-secondary);
}

.deep-dive-list,
.faq-list {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.deep-dive-item + .deep-dive-item {
  padding-top: 18px;
  border-top: 1px solid var(--border-subtle);
}

.deep-dive-copy + .deep-dive-copy {
  margin-top: 12px;
}

.faq-item {
  border: 1px solid var(--border-subtle);
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.5);
  padding: 16px 18px;
}

.faq-question {
  cursor: pointer;
  list-style: none;
  font-family: var(--font-display);
  font-size: 17px;
  font-weight: 700;
  line-height: 1.4;
  color: var(--text);
}

.faq-question::-webkit-details-marker {
  display: none;
}

.faq-answer {
  margin-top: 12px;
}

.detail-list {
  margin: 0;
  padding-left: 18px;
  display: grid;
  gap: 12px;
  color: var(--text-secondary);
  font-family: var(--font-editorial);
  font-size: 15px;
  line-height: 1.7;
}

.play-cta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding: 24px 28px;
}

.play-cta__title {
  font-family: var(--font-display);
  font-size: 18px;
  font-weight: 700;
  letter-spacing: -0.02em;
  margin: 0 0 4px;
  color: var(--text);
}

.play-cta__text {
  margin: 0;
  font-size: 14px;
  color: var(--text-muted);
  line-height: 1.5;
}

.play-cta__btn {
  flex-shrink: 0;
  min-width: 140px;
}

.related-section {
  margin-top: 4px;
}

.related-grid {
  gap: 12px;
}

.sidebar {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 22px 20px;
  position: sticky;
  top: calc(72px + var(--safe-top));
}

.sidebar-heading {
  font-family: var(--font-display);
  font-size: 17px;
  font-weight: 700;
  line-height: 1.3;
  color: var(--text);
  margin: 0;
}

.sidebar-lead {
  margin: 0;
  font-size: 14px;
  color: var(--text-muted);
}

.sidebar-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.sidebar-more {
  margin-top: 4px;
  width: 100%;
  justify-content: center;
}

@media (max-width: 960px) {
  .sidebar {
    position: static;
  }
}

@media (max-width: 768px) {
  .header-title {
    max-width: calc(100% - 104px);
    font-size: clamp(16px, 4.2vw, 20px);
  }

  .about-section,
  .editorial-overview,
  .gallery-section,
  .deep-dive-section,
  .faq-section,
  .source-section {
    padding: 20px 18px;
  }

  .facts-grid {
    padding: 18px 20px;
  }

  .play-cta {
    flex-direction: column;
    align-items: stretch;
    text-align: center;
    padding: 20px;
  }

  .play-cta__btn {
    width: 100%;
  }

  .related-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .gallery-grid,
  .highlights-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 520px) {
  .related-grid {
    gap: 10px;
  }

  .detail-breadcrumb {
    font-size: 11px;
  }
}
</style>

<style>
.game-desc-html h3 {
  font-family: var(--font-display);
  font-size: 17px;
  font-weight: 700;
  margin: 0 0 10px;
  color: var(--text);
  letter-spacing: -0.02em;
}

.game-desc-html h3:not(:first-child) {
  margin-top: 24px;
}

.game-desc-html p {
  font-family: var(--font-editorial);
  margin: 0 0 10px;
  color: var(--text-secondary);
  font-size: 16px;
  line-height: 1.7;
}
</style>
