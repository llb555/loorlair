<template>
  <Teleport to="body">
    <div
      v-if="visible"
      class="consent-root"
      role="dialog"
      aria-modal="true"
      aria-labelledby="consent-title"
      aria-describedby="consent-desc"
    >
      <div class="consent-backdrop" aria-hidden="true" @click.prevent />
      <div class="consent-panel">
        <h2 id="consent-title" class="consent-title">Cookie preferences</h2>
        <p id="consent-desc" class="consent-desc">
          We use cookies and similar technologies for site operation and analytics.
          In the EU, UK, and EEA you can choose
          which optional categories to allow. See our
          <router-link to="/privacy" class="consent-link" @click="onPrivacyNav">
            Privacy Policy
          </router-link>
          for details.
        </p>

        <div v-if="showCustomize" class="consent-options">
          <label class="consent-option consent-option--locked">
            <input type="checkbox" checked disabled />
            <span>
              <strong>Necessary</strong>
              <span class="consent-option-hint">Required for basic site features.</span>
            </span>
          </label>
          <label class="consent-option">
            <input v-model="prefs.analytics" type="checkbox" />
            <span>
              <strong>Analytics</strong>
              <span class="consent-option-hint">Helps us understand traffic (Google tags).</span>
            </span>
          </label>
          <label class="consent-option">
            <input v-model="prefs.ads" type="checkbox" />
            <span>
              <strong>Advertising</strong>
              <span class="consent-option-hint"
                >Personalized ads and measurement (Google Consent Mode).</span
              >
            </span>
          </label>
        </div>

        <div class="consent-actions">
          <template v-if="!showCustomize">
            <button type="button" class="consent-btn consent-btn--primary" @click="onAcceptAll">
              Accept all
            </button>
            <button type="button" class="consent-btn" @click="onReject">Reject optional</button>
            <button type="button" class="consent-btn consent-btn--ghost" @click="showCustomize = true">
              Customize
            </button>
          </template>
          <template v-else>
            <button type="button" class="consent-btn consent-btn--primary" @click="onSaveCustom">
              Save choices
            </button>
            <button type="button" class="consent-btn consent-btn--ghost" @click="showCustomize = false">
              Back
            </button>
          </template>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import {
  acceptAllConsent,
  rejectOptionalConsent,
  applyConsentChoices,
  registerConsentBannerRef,
  openConsentSettings,
} from '@/utils/consent/index.js'
import { CONSENT_STORAGE_KEY } from '@/config/consent.js'

const visible = ref(false)
const showCustomize = ref(false)
const prefs = ref({ ads: false, analytics: false })

function onAcceptAll() {
  acceptAllConsent()
  showCustomize.value = false
}

function onReject() {
  rejectOptionalConsent()
  showCustomize.value = false
}

function onSaveCustom() {
  applyConsentChoices({
    ads: prefs.value.ads,
    analytics: prefs.value.analytics,
    source: 'settings',
  })
  showCustomize.value = false
}

function onPrivacyNav() {
  visible.value = false
}

function handleOpenSettings() {
  try {
    const raw = localStorage.getItem(CONSENT_STORAGE_KEY)
    if (raw) {
      const data = JSON.parse(raw)
      prefs.value = {
        ads: Boolean(data.ads),
        analytics: Boolean(data.analytics),
      }
    }
  } catch {
    /* ignore */
  }
  showCustomize.value = true
  openConsentSettings()
}

onMounted(() => {
  registerConsentBannerRef(visible)
  window.addEventListener('llgame:consent-open', handleOpenSettings)
})

onUnmounted(() => {
  window.removeEventListener('llgame:consent-open', handleOpenSettings)
})
</script>

<style scoped>
.consent-root {
  position: fixed;
  inset: 0;
  z-index: 10000;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding: 16px;
  pointer-events: none;
}

.consent-backdrop {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.55);
  pointer-events: auto;
}

.consent-panel {
  position: relative;
  pointer-events: auto;
  width: min(560px, 100%);
  max-height: min(85vh, 640px);
  overflow-y: auto;
  background: var(--bg-elevated, #2d2d2d);
  color: var(--text, #f5f5f5);
  border: 1px solid var(--border-subtle);
  border-radius: 16px;
  padding: 20px 22px 22px;
  box-shadow: 0 16px 48px rgba(0, 0, 0, 0.45);
}

.consent-title {
  margin: 0 0 10px;
  font-size: 1.25rem;
  font-weight: 700;
  line-height: 1.3;
}

.consent-desc {
  margin: 0 0 16px;
  font-size: 0.9375rem;
  line-height: 1.55;
  color: var(--text-muted, #b0b0b0);
}

.consent-link {
  color: var(--accent, #7cb8ff);
  text-decoration: underline;
}

.consent-options {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 18px;
}

.consent-option {
  display: flex;
  gap: 12px;
  align-items: flex-start;
  cursor: pointer;
  font-size: 0.9rem;
  line-height: 1.45;
}

.consent-option--locked {
  opacity: 0.85;
  cursor: default;
}

.consent-option input {
  margin-top: 4px;
  width: 18px;
  height: 18px;
  flex-shrink: 0;
  accent-color: var(--accent, #7cb8ff);
}

.consent-option-hint {
  display: block;
  font-size: 0.8125rem;
  color: var(--text-muted, #999);
  margin-top: 2px;
}

.consent-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.consent-btn {
  flex: 1 1 auto;
  min-width: 120px;
  padding: 11px 16px;
  border-radius: 10px;
  border: 1px solid var(--border);
  background: var(--bg-subtle);
  color: inherit;
  font-size: 0.9375rem;
  font-weight: 600;
  cursor: pointer;
  transition:
    background 0.15s,
    border-color 0.15s;
}

.consent-btn:hover {
  background: var(--bg-subtle);
}

.consent-btn--primary {
  background: var(--accent, #3d7eff);
  border-color: transparent;
  color: var(--text);
}

.consent-btn--primary:hover {
  filter: brightness(1.08);
}

.consent-btn--ghost {
  flex: 0 1 auto;
  min-width: unset;
  background: transparent;
}

@media (min-width: 640px) {
  .consent-root {
    align-items: center;
  }
}
</style>
