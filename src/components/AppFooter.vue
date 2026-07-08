<template>
  <footer class="app-footer">
    <div class="footer-inner">
      <div class="footer-brand">
        <p class="footer-brand-name">{{ siteDisplayName }}</p>
        <p class="footer-tagline editorial-text">Free browser games — no download required.</p>
      </div>

      <nav class="footer-links" aria-label="Site links">
        <router-link to="/about">About Us</router-link>
        <router-link to="/privacy">Privacy Policy</router-link>
        <router-link to="/terms">Term of Use</router-link>
      </nav>
    </div>

    <p class="copyright">Copyright © {{ siteName }} 2026 All rights reserved.</p>
  </footer>
</template>

<script setup>
import { SITE_COPYRIGHT_BRAND, SITE_NAME } from '@/config/site.js'

const siteName = SITE_COPYRIGHT_BRAND
const siteDisplayName = SITE_NAME
</script>

<style scoped>
.app-footer {
  background: var(--header-bg);
  color: rgba(255, 255, 255, 0.72);
  padding: 40px var(--page-pad-x) max(36px, var(--safe-bottom));
  margin-top: auto;
}

.footer-inner {
  max-width: var(--max-width);
  margin: 0 auto 24px;
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 24px 32px;
}

.footer-brand {
  max-width: 320px;
}

.footer-brand-name {
  margin: 0 0 6px;
  font-family: var(--font-display);
  font-size: 20px;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: #fff;
}

.footer-tagline {
  margin: 0;
  font-size: 14px;
  line-height: 1.55;
  color: rgba(255, 255, 255, 0.55);
}

.footer-links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 20px;
}

.footer-links a {
  color: rgba(255, 255, 255, 0.65);
  font-size: 14px;
  font-weight: 500;
  line-height: 1.5;
  transition: color 0.2s;
  padding: 4px 0;
}

.footer-links a:hover,
.footer-links a.router-link-active {
  color: var(--loot-green);
}

.copyright {
  max-width: var(--max-width);
  margin: 0 auto;
  text-align: center;
  color: rgba(255, 255, 255, 0.38);
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.04em;
  line-height: 1.55;
}

@media (max-width: 640px) {
  .footer-inner {
    flex-direction: column;
    gap: 20px;
  }

  .footer-links {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
}
</style>
