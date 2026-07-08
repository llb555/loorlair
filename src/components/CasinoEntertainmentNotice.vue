<template>
  <div class="casino-notice" role="alert">
    <span class="casino-notice-badge" aria-hidden="true">18+</span>
    <div class="casino-notice-copy">
      <p class="casino-notice-title">{{ CASINO_DISCLAIMER_HEADING }}</p>
      <p class="casino-notice-text">{{ CASINO_ENTERTAINMENT_DISCLAIMER }}</p>
      <p class="casino-notice-detail">{{ CASINO_ENTERTAINMENT_DISCLAIMER_DETAIL }}</p>
    </div>
  </div>
</template>

<script setup>
import {
  CASINO_DISCLAIMER_HEADING,
  CASINO_ENTERTAINMENT_DISCLAIMER,
  CASINO_ENTERTAINMENT_DISCLAIMER_DETAIL,
} from '@/utils/casinoGames.js'
</script>

<style scoped>
.casino-notice {
  display: flex;
  gap: 14px;
  align-items: flex-start;
  margin: 0;
  padding: 14px 16px;
  border-radius: 14px;
  background: linear-gradient(135deg, rgba(255, 168, 40, 0.22), rgba(255, 80, 60, 0.12));
  border: 2px solid rgba(255, 190, 70, 0.55);
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.35) inset;
}

.casino-notice-badge {
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 44px;
  height: 44px;
  border-radius: 10px;
  font-size: 15px;
  font-weight: 800;
  letter-spacing: 0.02em;
  color: #1a1208;
  background: linear-gradient(180deg,rgb(97, 182, 141),rgb(34, 216, 52));
  border: 1px solid rgba(255, 255, 255, 0.35);
}

.casino-notice-copy {
  min-width: 0;
}

.casino-notice-title {
  margin: 0 0 6px;
  font-size: 15px;
  font-weight: 700;
  color: var(--text);
  line-height: 1.35;
}

.casino-notice-text,
.casino-notice-detail {
  margin: 0;
  font-size: 13px;
  line-height: 1.5;
  color: var(--text-secondary);
}

.casino-notice-detail {
  margin-top: 6px;
  color: var(--text-muted);
}
</style>
