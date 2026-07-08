<template>
  <AppImage
    :src="primarySrc"
    :src-list="fallbackList"
    :srcset="srcsetAttr"
    :sizes="sizesAttr"
    :backdrop-src="backdropSrc"
    :object-fit="objectFit"
    :object-position="objectPosition"
    :promo-backdrop="effectivePromoBackdrop"
    :foreground-scale="foregroundScale"
    :backdrop-scale="backdropScale"
    :alt="alt || game?.name || ''"
    :fallback-text="fallbackText || game?.name?.charAt(0) || ''"
    v-bind="$attrs"
  />
</template>

<script setup>
import { computed } from 'vue'
import {
  gameIconCandidates,
  gameIconSrcset,
  gameIconSizes,
  gameIconBackdropSrc,
} from '@/utils/gameImages.js'
import AppImage from './AppImage.vue'

/**
 * Double-image promo effect:
 * - foreground keeps the game art/title fully visible (`contain`)
 * - backdrop fills leftover space with a blurred version of the same art
 */
const PROMO_SLOTS = new Set([
  'card',
  'category',
  'icon',
  'featured',
  'carousel',
  'hero',
  'full',
])

const props = defineProps({
  game: { type: Object, required: true },
  iconSlot: { type: String, default: 'card' },
  displayPx: { type: Number, default: undefined },
  /** contain keeps in-image titles visible; promoBackdrop fills gaps with blurred art */
  objectFit: { type: String, default: 'contain' },
  objectPosition: { type: String, default: 'center center' },
  promoBackdrop: { type: Boolean, default: true },
  /** Foreground art scale when promoBackdrop is on — keep at 1.0 for sharpest icons. */
  foregroundScale: { type: Number, default: 1 },
  /** Backdrop stretch scale behind foreground. */
  backdropScale: { type: Number, default: 1.05 },
  alt: { type: String, default: '' },
  fallbackText: { type: String, default: '' },
})

defineOptions({ inheritAttrs: false })

const effectivePromoBackdrop = computed(
  () => props.promoBackdrop && PROMO_SLOTS.has(props.iconSlot)
)

const imageScale = computed(() =>
  effectivePromoBackdrop.value ? props.foregroundScale : 1
)

const candidates = computed(() =>
  gameIconCandidates(props.game, props.iconSlot, props.displayPx, imageScale.value)
)

const primarySrc = computed(() => candidates.value[0] || '')

const fallbackList = computed(() => {
  const rest = candidates.value.slice(1)
  return rest.length ? rest : candidates.value
})

const srcsetAttr = computed(
  () =>
    gameIconSrcset(props.game, props.iconSlot, props.displayPx, imageScale.value) ||
    undefined
)

const sizesAttr = computed(() =>
  srcsetAttr.value
    ? gameIconSizes(props.iconSlot, props.displayPx, imageScale.value)
    : undefined
)

const backdropSrc = computed(() =>
  effectivePromoBackdrop.value ? gameIconBackdropSrc(props.game) : ''
)
</script>
