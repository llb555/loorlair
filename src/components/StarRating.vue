<template>
  <div class="stars" :class="{ small }" aria-label="Rating">
    <span
      v-for="i in 5"
      :key="i"
      class="star"
      :class="starClass(i)"
    />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { ratingToStarValue } from '@/utils/helpers'

const props = defineProps({
  rating: { type: [String, Number], default: 0 },
  small: Boolean,
})

const value = computed(() => ratingToStarValue(props.rating))

function starClass(index) {
  const v = value.value
  if (v >= index) return 'full'
  if (v >= index - 0.5) return 'half'
  return 'empty'
}
</script>

<style scoped>
.stars {
  display: flex;
  gap: 2px;
  align-items: center;
}

.star {
  width: 18px;
  height: 18px;
  display: inline-block;
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
}

.stars.small .star {
  width: 11px;
  height: 11px;
}

.star.full {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='%23ffc107' d='M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z'/%3E%3C/svg%3E");
}

.star.half {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cdefs%3E%3ClinearGradient id='h'%3E%3Cstop offset='50%25' stop-color='%23ffc107'/%3E%3Cstop offset='50%25' stop-color='%23444'/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath fill='url(%23h)' d='M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z'/%3E%3C/svg%3E");
}

.star.empty {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='%23444' d='M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z'/%3E%3C/svg%3E");
}
</style>
