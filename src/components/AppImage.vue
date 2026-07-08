<template>
  <div
    class="app-image"
    :class="{
      loaded,
      failed,
      fill,
      'promo-backdrop': promoBackdrop,
      [`fit-${objectFit}`]: !promoBackdrop,
    }"
    :style="aspectStyle"
  >
    <div v-if="!loaded && !failed" class="img-shimmer" aria-hidden="true" />
    <img
      v-if="promoBackdrop && backdropSrc && !failed"
      class="img-backdrop"
      :src="backdropSrc"
      alt=""
      aria-hidden="true"
      loading="lazy"
      decoding="async"
      draggable="false"
    />
    <img
      ref="imgRef"
      v-show="!failed"
      :class="{ 'img-foreground': promoBackdrop }"
      :src="activeSrc"
      :alt="alt"
      :loading="eager ? 'eager' : 'lazy'"
      :fetchpriority="eager ? 'high' : 'auto'"
      decoding="async"
      :width="width"
      :height="height"
      :sizes="useSrcset ? sizes : undefined"
      :srcset="useSrcset ? srcset : undefined"
      draggable="false"
      @load="onLoad"
      @error="onError"
    />
    <div v-if="failed && fallbackText" class="img-fallback">{{ fallbackText }}</div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, nextTick } from 'vue'

const props = defineProps({
  src: { type: String, required: true },
  srcList: { type: Array, default: () => [] },
  alt: { type: String, default: '' },
  eager: { type: Boolean, default: false },
  fill: { type: Boolean, default: true },
  objectFit: {
    type: String,
    default: 'cover',
    validator: (v) => v === 'cover' || v === 'contain',
  },
  objectPosition: { type: String, default: 'center center' },
  promoBackdrop: { type: Boolean, default: false },
  /** Foreground scale when promoBackdrop (CSS var --promo-fg-scale). */
  foregroundScale: { type: Number, default: 1.1 },
  /** Backdrop scale when promoBackdrop (CSS var --promo-bg-scale). */
  backdropScale: { type: Number, default: 1.08 },
  /** Smaller image for blurred promo fill (defaults to main src). */
  backdropSrc: { type: String, default: '' },
  aspectRatio: { type: String, default: '' },
  width: { type: [Number, String], default: undefined },
  height: { type: [Number, String], default: undefined },
  sizes: { type: String, default: undefined },
  srcset: { type: String, default: undefined },
  fallbackText: { type: String, default: '' },
})

const imgRef = ref(null)
const loaded = ref(false)
const failed = ref(false)
const candidateIndex = ref(0)

const candidates = computed(() => {
  const list = props.srcList?.length ? props.srcList : [props.src]
  return [...new Set(list.filter(Boolean))]
})

const activeSrc = computed(
  () => candidates.value[candidateIndex.value] || props.src || ''
)

const backdropSrc = computed(
  () => props.backdropSrc || activeSrc.value
)

const useSrcset = computed(
  () =>
    Boolean(props.srcset) &&
    candidateIndex.value === 0 &&
    !failed.value
)

const aspectStyle = computed(() => {
  const style = {}
  if (props.aspectRatio) style.aspectRatio = props.aspectRatio
  if (props.promoBackdrop) {
    style['--promo-fg-scale'] = String(props.foregroundScale)
    style['--promo-bg-scale'] = String(props.backdropScale)
  }
  return Object.keys(style).length ? style : undefined
})

function resetLoadState() {
  candidateIndex.value = 0
  loaded.value = false
  failed.value = false
}

function onLoad() {
  loaded.value = true
  failed.value = false
}

function onError() {
  if (candidateIndex.value < candidates.value.length - 1) {
    candidateIndex.value += 1
    loaded.value = false
    failed.value = false
    nextTick(syncFromImgEl)
    return
  }
  failed.value = true
  loaded.value = false
}

function syncFromImgEl() {
  const el = imgRef.value
  if (!el || !activeSrc.value) return
  if (el.complete) {
    if (el.naturalWidth > 0) onLoad()
    else onError()
  }
}

onMounted(() => {
  nextTick(syncFromImgEl)
})

watch(candidates, () => {
  resetLoadState()
  nextTick(syncFromImgEl)
})
</script>

<style scoped>
.app-image {
  position: relative;
  overflow: hidden;
  background: var(--bg-card);
}

.app-image.fill {
  width: 100%;
  height: 100%;
}

.app-image img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: v-bind(objectPosition);
  opacity: 0;
  transition: opacity 0.25s ease;
  image-rendering: auto;
}

.app-image.fit-contain img {
  object-fit: contain;
  object-position: center center;
}

/* Full promo art (in-image title) + stretched cover fill behind it. */
.app-image.promo-backdrop::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 1;
  background: linear-gradient(
    180deg,
    rgba(0, 0, 0, 0.04) 0%,
    rgba(0, 0, 0, 0.1) 100%
  );
  pointer-events: none;
}

.app-image.promo-backdrop .img-backdrop {
  position: absolute;
  inset: 0;
  z-index: 0;
  object-fit: cover;
  object-position: center center;
  transform: scale(var(--promo-bg-scale, 1.05));
  filter: blur(5px) brightness(0.8) saturate(1.12);
  opacity: 1;
  pointer-events: none;
}

.app-image.promo-backdrop .img-foreground {
  position: absolute;
  inset: 0;
  z-index: 2;
  object-fit: contain;
  object-position: center center;
  transform: scale(var(--promo-fg-scale, 1));
  transform-origin: center center;
}

.app-image.loaded img {
  opacity: 1;
}

.app-image.promo-backdrop.loaded .img-backdrop {
  opacity: 1;
}

.img-shimmer {
  position: absolute;
  inset: 0;
  z-index: 2;
  background: linear-gradient(90deg, #ececec 0%, #f5f5f5 45%, #ececec 90%);
  background-size: 200% 100%;
  animation: shimmer 1.2s ease-in-out infinite;
}

.img-fallback {
  position: absolute;
  inset: 0;
  z-index: 3;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, var(--accent), #cc6600);
  font-size: 28px;
  font-weight: 700;
  color: var(--text);
}

@keyframes shimmer {
  0% {
    background-position: 100% 0;
  }
  100% {
    background-position: -100% 0;
  }
}
</style>
