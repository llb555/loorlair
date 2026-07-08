<template>
  <section
    class="carousel-section"
    :class="{ 'carousel-section--contained': contained }"
    tabindex="0"
    aria-label="Featured games carousel. Use left and right arrow keys to change slides."
    @keydown="onKeydown"
  >
    <div class="carousel-stage">
      <div class="carousel-row">
        <button
          v-if="games.length > 1"
          type="button"
          class="nav-btn nav-prev"
          aria-label="Previous slide"
          @click.stop="onPrevClick"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>

        <div
          ref="stageRef"
          class="carousel-viewport"
          @pointerdown="onPointerDown"
          @pointermove="onPointerMove"
          @pointerup="onPointerUp"
          @pointercancel="onPointerUp"
          @pointerleave="onPointerUp"
        >
          <div class="carousel-track">
            <div
              v-for="(game, i) in games"
              :key="(game.src || game.name) + '-' + i"
              class="carousel-slide"
              :class="{ active: i === activeIndex }"
              :style="slideStyle(i)"
              :aria-hidden="i !== activeIndex"
            >
              <CarouselSlide
                :game="game"
                :display-px="carouselDisplayPx"
                :eager="i === activeIndex"
                @click="onSlideClick(i)"
              />
            </div>
          </div>
        </div>

        <button
          v-if="games.length > 1"
          type="button"
          class="nav-btn nav-next"
          aria-label="Next slide"
          @click.stop="onNextClick"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
            <path d="M9 18l6-6-6-6-6" />
          </svg>
        </button>
      </div>

      <div
        v-if="games.length > 1"
        class="carousel-dots"
        @click.stop
      >
        <button
          v-for="(_, di) in games"
          :key="'dot-' + di"
          type="button"
          class="dot"
          :class="{ active: di === activeIndex }"
          :aria-label="`Go to slide ${di + 1}`"
          @click="goTo(di)"
        />
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { gameDetailRoute } from '@/utils/games.js'
import CarouselSlide from './CarouselSlide.vue'

const props = defineProps({
  games: { type: Array, required: true },
  /** Clip side slides — use beside a sidebar on home spotlight. */
  contained: { type: Boolean, default: false },
})

const STACK_VISIBLE = 1

const router = useRouter()
const activeIndex = ref(0)
const stageRef = ref(null)

const dragStartX = ref(0)
const dragging = ref(false)
const dragMoved = ref(false)
const windowWidth = ref(
  typeof window !== 'undefined' ? window.innerWidth : 1200
)

const carouselDisplayPx = computed(() => {
  const w = windowWidth.value
  if (props.contained) {
    // Spotlight column ≈ viewport minus fixed trending aside, gap, and nav buttons.
    const aside = 280
    const gap = 24
    const chrome = 96
    const mainW = w - aside - gap - chrome
    return Math.min(480, Math.max(260, mainW))
  }
  const maxW = w <= 480 ? w - 32 : w <= 768 ? w - 48 : 520
  return Math.min(520, maxW)
})

let timer

function normalizeOffset(index) {
  const total = props.games.length
  if (total <= 1) return 0
  let diff = index - activeIndex.value
  while (diff > total / 2) diff -= total
  while (diff < -total / 2) diff += total
  return diff
}

function slideStyle(index) {
  const diff = normalizeOffset(index)
  const abs = Math.abs(diff)
  const dir = diff === 0 ? 0 : diff > 0 ? 1 : -1

  if (props.contained && abs > 0) {
    return {
      opacity: 0,
      pointerEvents: 'none',
      transform: 'translateX(0) scale(0.92)',
      zIndex: 0,
    }
  }

  if (abs > STACK_VISIBLE + 1) {
    return {
      opacity: 0,
      pointerEvents: 'none',
      transform: `translateX(${dir * 110}%) scale(0.72)`,
      zIndex: 0,
    }
  }

  const scale = 1 - abs * (props.contained ? 0.03 : 0.04)
  const gap = props.contained
    ? windowWidth.value <= 480
      ? 12
      : 16
    : windowWidth.value <= 480
      ? 24
      : 32
  const translateX = diff * gap
  const translateY = abs * 2
  const rotateY = props.contained ? 0 : diff * -3
  const zIndex = 30 - abs
  const opacity = diff === 0 ? 1 : Math.max(0.55, 0.92 - abs * 0.12)

  return {
    transform: `translateX(${translateX}%) translateY(${translateY}px) scale(${scale}) rotateY(${rotateY}deg)`,
    zIndex,
    opacity,
    pointerEvents: abs <= STACK_VISIBLE ? 'auto' : 'none',
  }
}

function updateLayoutMode() {
  windowWidth.value = window.innerWidth
}

function goTo(i) {
  activeIndex.value = i
  resetAutoplay()
}

function onSlideClick(i) {
  if (dragMoved.value) return
  if (i === activeIndex.value) {
    router.push(gameDetailRoute(props.games[i]))
  } else {
    goTo(i)
  }
}

function next() {
  activeIndex.value = (activeIndex.value + 1) % props.games.length
}

function prev() {
  activeIndex.value =
    (activeIndex.value - 1 + props.games.length) % props.games.length
}

function onPrevClick() {
  prev()
  resetAutoplay()
}

function onNextClick() {
  next()
  resetAutoplay()
}

function resetAutoplay() {
  clearInterval(timer)
  if (props.games.length > 1) {
    timer = setInterval(next, 4000)
  }
}

function onPointerDown(e) {
  dragging.value = true
  dragMoved.value = false
  dragStartX.value = e.clientX
  stageRef.value?.setPointerCapture(e.pointerId)
}

function onPointerMove(e) {
  if (!dragging.value) return
  if (Math.abs(e.clientX - dragStartX.value) > 8) {
    dragMoved.value = true
  }
}

function onPointerUp(e) {
  if (!dragging.value) return
  const delta = e.clientX - dragStartX.value
  dragging.value = false
  stageRef.value?.releasePointerCapture(e.pointerId)

  if (Math.abs(delta) > 50) {
    if (delta < 0) next()
    else prev()
    resetAutoplay()
  }
}

function onKeydown(e) {
  if (e.key === 'ArrowLeft') {
    e.preventDefault()
    onPrevClick()
  } else if (e.key === 'ArrowRight') {
    e.preventDefault()
    onNextClick()
  }
}

onMounted(() => {
  updateLayoutMode()
  window.addEventListener('resize', updateLayoutMode)
  resetAutoplay()
})

onUnmounted(() => {
  clearInterval(timer)
  window.removeEventListener('resize', updateLayoutMode)
})
</script>

<style scoped>
.carousel-section {
  padding: 0;
  user-select: none;
  outline: none;
}

.carousel-section:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 4px;
  border-radius: 12px;
}

.carousel-stage {
  margin: 0 auto;
  max-width: 720px;
  padding: 12px 16px 4px;
  overflow: visible;
}

.carousel-row {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
}

.carousel-viewport {
  position: relative;
  flex: 1 1 auto;
  width: 100%;
  max-width: 520px;
  min-width: 0;
  aspect-ratio: 260 / 140;
  perspective: 1000px;
  overflow: visible;
  touch-action: pan-y;
  cursor: grab;
}

.carousel-viewport:active {
  cursor: grabbing;
}

.carousel-track {
  position: relative;
  width: 100%;
  height: 100%;
}

.carousel-slide {
  position: absolute;
  inset: 0;
  transform-origin: center center;
  transition:
    transform 0.48s cubic-bezier(0.22, 0.9, 0.28, 1),
    opacity 0.38s ease;
  will-change: transform, opacity;
}

.carousel-slide.active :deep(.slide-card) {
  border-color: var(--accent);
  box-shadow:
    0 14px 36px rgba(255, 140, 0, 0.18),
    var(--shadow-md);
}

.carousel-slide:not(.active) :deep(.slide-card) {
  box-shadow: var(--shadow-sm);
}

.carousel-dots {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 12px 0 0;
  pointer-events: auto;
}

.dot {
  width: 8px;
  height: 8px;
  padding: 0;
  border-radius: 999px;
  background: var(--border);
  border: none;
  transition:
    width 0.25s ease,
    background 0.25s ease;
}

.dot.active {
  width: 22px;
  background: var(--accent);
}

.dot:hover:not(.active) {
  background: rgba(255, 140, 0, 0.45);
}

.nav-btn {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--bg);
  color: var(--accent);
  border: 1px solid var(--border);
  box-shadow: var(--shadow-sm);
  transition:
    transform 0.15s,
    background 0.15s,
    border-color 0.15s,
    color 0.15s;
}

.nav-btn:hover {
  background: var(--accent);
  color: #fff;
  border-color: var(--accent);
  transform: scale(1.05);
}

.nav-btn:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

@media (max-width: 900px) {
  .nav-btn {
    width: 38px;
    height: 38px;
  }

  .carousel-row {
    gap: 8px;
  }
}

@media (max-width: 768px) {
  .carousel-stage {
    max-width: 100%;
    padding: 8px 12px 4px;
  }

  .carousel-viewport {
    max-width: 100%;
  }

  .nav-btn {
    display: none;
  }

  .carousel-dots {
    padding: 8px 0 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .carousel-slide {
    transition: none;
  }
}

/* Contained spotlight — must override base .carousel-stage / .carousel-viewport below */
.carousel-section--contained {
  width: 100%;
  max-width: 100%;
  overflow: hidden;
  contain: paint;
}

.carousel-section--contained .carousel-stage {
  max-width: 100%;
  margin: 0;
  padding: 8px 0 4px;
  overflow: hidden;
}

.carousel-section--contained .carousel-viewport {
  max-width: 100%;
  overflow: hidden;
  perspective: none;
}

.carousel-section--contained .carousel-row {
  gap: 8px;
}

.carousel-section--contained .nav-btn {
  width: 36px;
  height: 36px;
  flex-shrink: 0;
}
</style>
