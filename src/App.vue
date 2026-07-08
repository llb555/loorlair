<template>
  <a href="#main-content" class="skip-link">Skip to main content</a>

  <div class="app-root">
    <Transition name="sk-fade">
      <div v-if="showSkeleton" class="route-skeleton-layer">
        <PageSkeleton :variant="skeletonVariant" />
      </div>
    </Transition>

    <router-view v-slot="{ Component, route }">
      <keep-alive :include="['GamesHome']">
        <component
          :is="Component"
          :key="route.name === 'game-play' ? route.path : route.fullPath"
        />
      </keep-alive>
    </router-view>

    <GamePreviewModal />
    <ConsentBanner />
  </div>
</template>

<script setup>
import { computed, watch, nextTick } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import PageSkeleton from '@/components/PageSkeleton.vue'
import GamePreviewModal from '@/components/GamePreviewModal.vue'
import ConsentBanner from '@/components/ConsentBanner.vue'
import { routeLoading, booting, skeletonVariant } from '@/utils/routeLoading.js'
import { findGameByPath } from '@/utils/games.js'
import { openGamePreview } from '@/composables/useGamePreview.js'

const route = useRoute()
const router = useRouter()

const showSkeleton = computed(() => booting.value || routeLoading.value)

async function consumePreviewQuery() {
  const slug = route.query.preview
  if (slug == null || slug === '') return

  const game = findGameByPath(String(slug))
  const nextQuery = { ...route.query }
  delete nextQuery.preview

  await router.replace({
    path: route.path,
    query: nextQuery,
    hash: route.hash,
  })

  if (game) {
    await nextTick()
    openGamePreview(game)
  }
}

watch(() => route.query.preview, consumePreviewQuery, { immediate: true })
</script>

<style scoped>
.app-root {
  min-height: 100vh;
  position: relative;
}

.route-skeleton-layer {
  position: fixed;
  inset: 0;
  z-index: 500;
  overflow-y: auto;
  background: var(--bg);
}

.sk-fade-enter-active,
.sk-fade-leave-active {
  transition: opacity 0.2s ease;
}

.sk-fade-enter-from,
.sk-fade-leave-to {
  opacity: 0;
}
</style>
