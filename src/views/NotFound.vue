<template>
  <div class="page-shell not-found-page">
    <GamesNavbar :show-search="false" @toggle-menu="menuOpen = true" />

    <SideMenu
      :open="menuOpen"
      :categories="menuCategories"
      active-category="home"
      @close="menuOpen = false"
    />

    <main id="main-content" class="page-main not-found-main page-content" tabindex="-1">
      <div class="not-found-card surface-card">
        <p class="code" aria-hidden="true">404</p>
        <h1 class="title page-headline page-headline--serif">Page not found</h1>
        <p class="message page-lead">
          The page you're looking for doesn't exist or may have been moved.
        </p>
        <div class="btn-row" style="justify-content: center">
          <router-link to="/games" class="btn btn-primary">Browse Games</router-link>
          <router-link to="/articles" class="btn btn-secondary">Articles</router-link>
        </div>
      </div>
    </main>

    <AppFooter />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { sideMenuCategories } from '@/utils/games.js'
import GamesNavbar from '@/components/GamesNavbar.vue'
import SideMenu from '@/components/SideMenu.vue'
import AppFooter from '@/components/AppFooter.vue'

const menuOpen = ref(false)
const menuCategories = sideMenuCategories()
</script>

<style scoped>
.not-found-main {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 48px 20px 80px;
}

.not-found-card {
  text-align: center;
  padding: 48px 36px;
  max-width: 480px;
  width: 100%;
}

.code {
  font-family: var(--font-display);
  font-size: clamp(72px, 14vw, 120px);
  font-weight: 700;
  line-height: 1;
  background: linear-gradient(135deg, var(--loot-green), var(--accent));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  opacity: 0.45;
  margin-bottom: 4px;
}

.title {
  margin-bottom: 12px;
}

.message {
  margin: 0 auto 28px;
  text-align: center;
}

@media (min-width: 1024px) {
  .not-found-page {
    padding-top: var(--header-h-desktop);
  }
}

@media (max-width: 768px) {
  .not-found-main {
    padding: 32px 16px max(40px, env(safe-area-inset-bottom, 0px));
  }

  .not-found-card {
    padding: 36px 24px;
  }
}
</style>
