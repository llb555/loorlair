<template>
  <aside
    class="casino-disclaimer"
    role="alert"
    aria-label="Entertainment-only notice"
  >
    <span class="casino-disclaimer-badge" aria-hidden="true">18+</span>
    <div class="casino-disclaimer-text">
      <p class="casino-disclaimer-title">{{ CASINO_DISCLAIMER_TITLE }}</p>
      <p>{{ CASINO_ENTERTAINMENT_DISCLAIMER }}</p>
      <p class="casino-disclaimer-sub">{{ CASINO_ENTERTAINMENT_DISCLAIMER_SUB }}</p>
    </div>
  </aside>
</template>

<script setup>
import {
  CASINO_DISCLAIMER_TITLE,
  CASINO_ENTERTAINMENT_DISCLAIMER,
  CASINO_ENTERTAINMENT_DISCLAIMER_SUB,
} from '@/utils/casinoGames.js'
</script>

<style scoped>
.casino-disclaimer {
  display: flex;
  gap: 14px;
  align-items: flex-start;
  margin: 0;
  padding: 14px 16px;
  border-radius: 14px;
  background: linear-gradient(
    135deg,
    rgba(110, 230, 92, 0.22) 0%,
    rgba(67, 227, 110, 0.14) 100%
  );
  border: 2px solid rgba(63, 205, 96, 0.55);
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.35) inset;
  color: var(--text);
}

.casino-disclaimer-badge {
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 44px;
  height: 44px;
  padding: 0 10px;
  border-radius: 10px;
  background:rgb(52, 216, 90);
  font-size: 15px;
  font-weight: 800;
  letter-spacing: 0.02em;
  line-height: 1;
}

.casino-disclaimer-text {
  flex: 1;
  min-width: 0;
  font-size: 14px;
  line-height: 1.55;
}

.casino-disclaimer-title {
  margin: 0 0 6px;
  font-size: 15px;
  font-weight: 700;
  color:rgb(41, 212, 115);
}

.casino-disclaimer-text p {
  margin: 0 0 4px;
  color: var(--text-secondary);
}

.casino-disclaimer-sub {
  margin: 0 !important;
  font-size: 13px;
  color: var(--text-muted) !important;
}
</style>
