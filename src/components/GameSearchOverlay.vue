<template>
  <Teleport to="body">
    <Transition
      name="search-overlay-fade"
      mode="out-in"
      @after-enter="onAfterEnter"
      @after-leave="onAfterLeave"
    >
      <div
        v-if="open"
        key="game-search-overlay"
        ref="dialogRef"
        class="search-overlay"
        role="dialog"
        aria-modal="true"
        aria-label="Search games"
      >
        <button
          type="button"
          class="search-scrim"
          aria-label="Close search"
          @click="close"
        />

        <div class="search-panel">
          <div class="search-panel-inner">
            <div class="search-top">
              <button
                type="button"
                class="top-btn"
                aria-label="Open category menu"
                @click="onMenuClick"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              </button>

              <router-link
                to="/games"
                class="search-logo"
                :aria-label="`${siteName} home`"
                @click="close"
              >
                <img :src="siteLogo" alt="" class="search-logo-img" width="187" height="120" decoding="async" />
              </router-link>

              <button
                type="button"
                class="top-btn"
                aria-label="Close search"
                @click="close"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form class="search-bar" @submit.prevent="submit">
              <input
                ref="inputRef"
                v-model="localQuery"
                type="search"
                class="search-bar-input"
                placeholder="What are you looking for?"
                autocomplete="off"
                enterkeyhint="search"
              />
              <button
                type="submit"
                class="search-bar-submit"
                :disabled="!canSubmit"
                aria-label="Search"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
                  <circle cx="11" cy="11" r="7" />
                  <path d="M20 20l-3-3" />
                </svg>
              </button>
            </form>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { ref, computed, watch, nextTick, onUnmounted } from 'vue'
import { useFocusTrap, useEscapeKey } from '@/utils/a11y.js'
import { lockBodyScroll, unlockBodyScroll } from '@/utils/scrollLock.js'
import { SITE_LOGO, SITE_NAME } from '@/config/site.js'

const siteLogo = SITE_LOGO
const siteName = SITE_NAME

const props = defineProps({
  open: { type: Boolean, default: false },
  query: { type: String, default: '' },
})

const emit = defineEmits(['update:open', 'update:query', 'submit', 'close', 'toggle-menu'])

const dialogRef = ref(null)
const inputRef = ref(null)
const localQuery = ref('')
const scrollLocked = ref(false)

const isOpen = computed({
  get: () => props.open,
  set: (v) => emit('update:open', v),
})

const canSubmit = computed(() => localQuery.value.trim().length > 0)

useFocusTrap(dialogRef, isOpen)
useEscapeKey(close, isOpen)

watch(
  () => props.query,
  (q) => {
    if (props.open) localQuery.value = q
  }
)

function syncScrollLock(shouldLock) {
  if (shouldLock && !scrollLocked.value) {
    lockBodyScroll()
    scrollLocked.value = true
  } else if (!shouldLock && scrollLocked.value) {
    unlockBodyScroll()
    scrollLocked.value = false
  }
}

function onAfterEnter() {
  nextTick(() => inputRef.value?.focus())
}

function onAfterLeave() {
  syncScrollLock(false)
}

watch(
  () => props.open,
  (open) => {
    if (open) {
      localQuery.value = props.query
      syncScrollLock(true)
    }
  }
)

function close() {
  isOpen.value = false
  emit('close')
}

function onMenuClick() {
  close()
  emit('toggle-menu')
}

function submit() {
  const q = localQuery.value.trim()
  if (!q) return
  emit('update:query', q)
  emit('submit', q)
  isOpen.value = false
}

onUnmounted(() => {
  syncScrollLock(false)
})
</script>

<style scoped>
.search-overlay {
  position: fixed;
  inset: 0;
  z-index: 600;
  pointer-events: auto;
}

.search-scrim {
  position: absolute;
  inset: 0;
  border: none;
  background: rgba(0, 0, 0, 0.55);
  cursor: default;
}

.search-panel {
  position: relative;
  z-index: 1;
  width: 100%;
  background: var(--header-bg);
  padding-top: var(--safe-top);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.45);
}

.search-panel-inner {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 0 20px 18px;
}

.search-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  height: var(--header-h-mobile);
}

.top-btn {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  color: var(--accent);
  border-radius: 8px;
}

.top-btn:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.search-logo {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 0;
  line-height: 0;
}

.search-logo-img {
  display: block;
  height: 32px;
  width: auto;
  max-width: min(130px, 62vw);
  object-fit: contain;
}

.search-bar {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
}

.search-bar-input {
  width: 100%;
  height: 52px;
  padding: 0 52px 0 20px;
  border: none;
  border-radius: 999px;
  background: var(--bg);
  color: var(--text);
  font-family: var(--font-serif);
  font-size: clamp(15px, 3.8vw, 18px);
  font-weight: 400;
  text-align: center;
  outline: none;
}

.search-bar-input::placeholder {
  color: var(--text-faint);
  font-family: var(--font-serif);
}

.search-bar-input:focus {
  box-shadow: 0 0 0 2px rgba(255, 140, 0, 0.35);
}

.search-bar-submit {
  position: absolute;
  right: 6px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  color: var(--accent);
  flex-shrink: 0;
}

.search-bar-submit:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.search-bar-submit:not(:disabled):hover {
  background: rgba(82, 216, 105, 0.12);
}

.search-bar-submit:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

/* Panel slides from top */
.search-overlay-fade-enter-active .search-panel,
.search-overlay-fade-leave-active .search-panel {
  transition: transform 0.28s cubic-bezier(0.4, 0, 0.2, 1);
}

.search-overlay-fade-enter-active .search-scrim,
.search-overlay-fade-leave-active .search-scrim {
  transition: opacity 0.28s ease;
}

.search-overlay-fade-enter-from .search-panel,
.search-overlay-fade-leave-to .search-panel {
  transform: translateY(-100%);
}

.search-overlay-fade-enter-from .search-scrim,
.search-overlay-fade-leave-to .search-scrim {
  opacity: 0;
}

@media (min-width: 1024px) {
  .search-top {
    height: var(--header-h-desktop);
  }

  .search-logo-img {
    height: 46px;
    max-width: min(187px, 40vw);
  }

  .search-panel-inner {
    padding: 0 20px 22px;
  }

  .search-bar-input {
    height: 56px;
    font-size: 18px;
    padding-right: 56px;
  }
}

@media (max-width: 430px) {
  .search-panel {
    min-height: 100dvh;
    display: flex;
    flex-direction: column;
  }

  .search-panel-inner {
    flex: 1;
    display: flex;
    flex-direction: column;
    padding: 0 max(12px, env(safe-area-inset-right, 0px)) 18px
      max(12px, env(safe-area-inset-left, 0px));
    padding-bottom: calc(18px + var(--safe-bottom));
  }

  .search-top {
    gap: 6px;
  }

  .search-logo-img {
    height: 32px;
    max-width: min(130px, 62vw);
  }

  .search-bar {
    margin-top: auto;
    padding-bottom: 8px;
  }

  .search-bar-input {
    height: 48px;
    font-size: 16px;
    padding: 0 48px 0 16px;
  }

  .search-bar-submit {
    width: 36px;
    height: 36px;
    right: 4px;
  }
}
</style>
