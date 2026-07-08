<template>
  <div class="page-skeleton" :class="variant" aria-hidden="true" aria-busy="true">
    <div class="sk-header">
      <div class="sk-line sk-logo" />
      <div class="sk-nav">
        <div v-for="i in 5" :key="i" class="sk-pill" />
      </div>
    </div>

    <template v-if="variant === 'games'">
      <div class="sk-block sk-hero" />
      <div class="sk-row sk-hot">
        <div class="sk-block sk-hot-card" />
        <div class="sk-block sk-hot-card" />
      </div>
      <div class="sk-icon-row">
        <div v-for="i in 8" :key="i" class="sk-circle" />
      </div>
      <div class="sk-title-line" />
      <div class="sk-grid">
        <div v-for="i in 8" :key="i" class="sk-block sk-card" />
      </div>
    </template>

    <template v-else-if="variant === 'game-detail'">
      <div class="sk-detail-layout">
        <div class="sk-main">
          <div class="sk-block sk-detail-hero" />
          <div class="sk-block sk-detail-desc" />
        </div>
        <div class="sk-side">
          <div class="sk-line sk-side-title" />
          <div v-for="i in 4" :key="i" class="sk-block sk-side-card" />
        </div>
      </div>
    </template>

    <template v-else>
      <div class="sk-block sk-generic" />
      <div class="sk-line" />
      <div class="sk-line sk-short" />
    </template>
  </div>
</template>

<script setup>
defineProps({
  variant: {
    type: String,
    default: 'generic',
    validator: (v) =>
      ['games', 'game-detail', 'generic'].includes(v),
  },
})
</script>

<style scoped>
.page-skeleton {
  min-height: 100vh;
  background: var(--bg);
  padding: var(--header-h-mobile) 20px 40px;
  max-width: var(--max-width);
  margin: 0 auto;
  pointer-events: none;
}

.sk-header {
  display: none;
}

.sk-block,
.sk-line,
.sk-pill,
.sk-circle,
.sk-chip {
  background: linear-gradient(
    90deg,
    #ececec 0%,
    #f5f5f5 50%,
    #ececec 100%
  );
  background-size: 200% 100%;
  animation: shimmer 1.2s ease-in-out infinite;
  border-radius: 12px;
}

.sk-hero {
  height: 220px;
  border-radius: 16px;
  margin-bottom: 24px;
}

.sk-row {
  display: flex;
  gap: 16px;
  margin-bottom: 24px;
}

.sk-hot-card {
  flex: 1;
  height: 140px;
}

.sk-icon-row {
  display: flex;
  gap: 14px;
  margin-bottom: 32px;
  overflow: hidden;
}

.sk-circle {
  width: 72px;
  height: 72px;
  border-radius: 14px;
  flex-shrink: 0;
}

.sk-title-line {
  height: 28px;
  width: 200px;
  margin: 0 auto 24px;
  border-radius: 8px;
}

.sk-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
}

.sk-card {
  aspect-ratio: 260 / 140;
  width: 100%;
}

.sk-detail-layout {
  display: grid;
  grid-template-columns: 1fr 300px;
  gap: 24px;
}

.sk-detail-hero {
  height: 200px;
  margin-bottom: 20px;
}

.sk-detail-desc {
  height: 280px;
}

.sk-side-title {
  height: 18px;
  width: 140px;
  margin-bottom: 12px;
}

.sk-side-card {
  height: 72px;
  margin-bottom: 12px;
}

.sk-generic {
  height: 200px;
  margin-bottom: 16px;
}

.sk-line {
  height: 14px;
  margin-bottom: 10px;
}

.sk-short {
  width: 60%;
}

@keyframes shimmer {
  0% {
    background-position: 100% 0;
  }
  100% {
    background-position: -100% 0;
  }
}

@media (min-width: 1024px) {
  .page-skeleton {
    padding-top: var(--header-h-desktop);
  }
}

@media (max-width: 960px) {
  .sk-detail-layout {
    grid-template-columns: 1fr;
  }

  .sk-side {
    display: none;
  }
}

@media (max-width: 768px) {
  .sk-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
  }

  .sk-card {
    width: 100%;
  }

  .page-skeleton {
    padding-top: var(--header-h-mobile);
  }
}
</style>
