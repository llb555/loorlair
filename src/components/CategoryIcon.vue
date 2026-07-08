<template>
  <span
    class="category-icon"
    :style="iconStyle"
    aria-hidden="true"
  />
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  src: { type: String, required: true },
  size: { type: Number, default: 20 },
})

const iconStyle = computed(() => ({
  width: `${props.size}px`,
  height: `${props.size}px`,
  '--category-icon-url': `url(${props.src})`,
}))
</script>

<style scoped>
.category-icon {
  display: block;
  flex-shrink: 0;
  background: var(--category-icon-color, var(--accent));
  mask-image: var(--category-icon-url);
  mask-size: contain;
  mask-repeat: no-repeat;
  mask-position: center;
  -webkit-mask-image: var(--category-icon-url);
  -webkit-mask-size: contain;
  -webkit-mask-repeat: no-repeat;
  -webkit-mask-position: center;
}
</style>
