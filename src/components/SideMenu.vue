<template>
  <Teleport to="body">
    <div
      v-if="open"
      class="overlay"
      aria-hidden="true"
      tabindex="-1"
      @click="$emit('close')"
    />
    <aside
      ref="menuRef"
      class="side-menu"
      :class="{ open }"
      role="dialog"
      aria-modal="true"
      aria-label="Game categories"
    >
      <div class="menu-header">
        <h2 id="side-menu-title">Category</h2>
        <button class="close-btn" aria-label="Close menu" @click="$emit('close')">×</button>
      </div>
      <nav class="menu-list" aria-labelledby="side-menu-title">
        <router-link
          v-for="cat in categories"
          :key="cat.id"
          :to="cat.to"
          class="menu-item"
          :class="{ active: activeCategory === cat.id }"
          :aria-current="activeCategory === cat.id ? 'page' : undefined"
          @click="onMenuNav(cat, $event)"
        >
          <span class="menu-icon" aria-hidden="true">
            <CategoryIcon v-if="cat.iconSrc" :src="cat.iconSrc" />
            <span v-else-if="cat.icon" v-html="cat.icon" />
          </span>
          <span>{{ cat.label }}</span>
        </router-link>
      </nav>
      <router-link
        to="/articles"
        class="menu-extra-link menu-extra-link--highlight"
        :class="{ active: activeCategory === 'articles' }"
        aria-label="Go to Articles — guides and original reads"
        @click="$emit('close')"
      >
        <span class="menu-extra-label">Guides &amp; Articles</span>
        <span class="menu-extra-hint">Reviews, tips &amp; industry</span>
      </router-link>
    </aside>
  </Teleport>
</template>

<script setup>
import { ref, toRef } from 'vue'
import { useRoute } from 'vue-router'
import { useFocusTrap, useEscapeKey } from '@/utils/a11y.js'
import { clearScrollPosition } from '@/utils/scrollCache.js'
import CategoryIcon from './CategoryIcon.vue'

const props = defineProps({
  open: Boolean,
  categories: { type: Array, required: true },
  activeCategory: { type: String, default: 'home' },
})

const emit = defineEmits(['close'])

const route = useRoute()
const menuRef = ref(null)

function onMenuNav(cat, event) {
  emit('close')
  const target = cat.to?.split('?')[0]?.split('#')[0] || ''
  const current = route.path
  if (target && current === target) {
    event.preventDefault()
    if (route.name === 'games-category') {
      clearScrollPosition(route.fullPath)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }
}
const openRef = toRef(props, 'open')

useFocusTrap(menuRef, openRef)
useEscapeKey(() => emit('close'), openRef)
</script>

<style scoped>
.overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  z-index: 300;
}

.side-menu {
  position: fixed;
  top: 0;
  right: 0;
  width: min(320px, 85vw);
  height: 100%;
  background: var(--header-bg);
  color: rgba(255, 255, 255, 0.9);
  z-index: 400;
  transform: translateX(100%);
  transition: transform 0.3s ease;
  padding: max(20px, env(safe-area-inset-top, 0px)) 16px max(20px, env(safe-area-inset-bottom, 0px));
  overflow-y: auto;
  border-left: 1px solid rgba(255, 255, 255, 0.06);
}

.side-menu.open {
  transform: translateX(0);
}

.menu-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.menu-header h2 {
  font-family: var(--font-display);
  font-size: 20px;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: #fff;
}

.close-btn {
  color: rgba(255, 255, 255, 0.7);
  font-size: 28px;
  line-height: 1;
  padding: 4px 8px;
  border-radius: 8px;
}

.close-btn:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.menu-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.menu-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.06);
  color: rgba(255, 255, 255, 0.88);
  font-family: var(--font-display);
  font-size: 14px;
  font-weight: 600;
  transition: background 0.2s;
}

.menu-item:hover {
  background: rgba(255, 255, 255, 0.1);
}

.menu-item:focus-visible {
  outline: 2px solid var(--loot-green);
  outline-offset: 2px;
}

.menu-item.active {
  background: linear-gradient(135deg, rgba(var(--loot-green-rgb), 0.35), rgba(var(--accent-rgb), 0.45));
  color: #fff;
}

.menu-icon {
  width: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--loot-green);
}

.menu-item.active .menu-icon {
  color: white;
}

.menu-item.active .menu-icon :deep(svg) {
  stroke: white;
}

.menu-item.active .menu-icon :deep(.category-icon) {
  background: white;
}

.menu-extra-link {
  display: block;
  margin-top: 12px;
  text-align: center;
  font-size: 14px;
  font-weight: 500;
  padding: 12px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 12px;
  color: rgba(255, 255, 255, 0.75);
}

.menu-extra-link:first-of-type {
  margin-top: 24px;
}

.menu-extra-link--highlight {
  display: flex;
  flex-direction: column;
  gap: 4px;
  text-align: center;
  border-color: rgba(var(--loot-green-rgb), 0.35);
  background: rgba(var(--loot-green-rgb), 0.08);
  color: var(--loot-green);
}

.menu-extra-label {
  font-family: var(--font-display);
  font-size: 14px;
  font-weight: 700;
  color: #fff;
}

.menu-extra-hint {
  font-size: 12px;
  font-weight: 400;
  color: rgba(255, 255, 255, 0.5);
}

.menu-extra-link.active {
  background: rgba(255, 140, 0, 0.12);
  border-color: var(--accent);
}

.menu-extra-link:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

@media (max-width: 768px) {
  .side-menu {
    width: min(300px, 88vw);
    height: 100dvh;
    padding: max(16px, env(safe-area-inset-top, 0px))
      max(16px, env(safe-area-inset-right, 0px))
      max(20px, env(safe-area-inset-bottom, 0px))
      max(16px, env(safe-area-inset-left, 0px));
    -webkit-overflow-scrolling: touch;
  }

  .close-btn {
    min-width: var(--touch-target-min);
    min-height: var(--touch-target-min);
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  .menu-item {
    min-height: var(--touch-target-min);
    padding: 12px 18px;
  }

  .menu-extra-link {
    min-height: var(--touch-target-min);
    display: flex;
    align-items: center;
    justify-content: center;
  }
}

@media (prefers-reduced-motion: reduce) {
  .side-menu {
    transition: none;
  }
}
</style>
