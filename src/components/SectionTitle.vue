<template>
  <div class="section-title-wrap" :class="{ 'align-left': align === 'left', centered: align === 'center' }">
    <span v-if="!serif" class="title-accent" aria-hidden="true" />
    <h2
      :id="id"
      class="section-title"
      :class="{ serif: serif, 'align-left': align === 'left' }"
    >
      {{ title }}
    </h2>
  </div>
</template>

<script setup>
defineProps({
  title: { type: String, required: true },
  serif: { type: Boolean, default: false },
  id: { type: String, default: undefined },
  align: { type: String, default: 'center' },
})
</script>

<style scoped>
.section-title-wrap {
  display: flex;
  align-items: stretch;
  gap: 14px;
  margin-bottom: 20px;
}

.section-title-wrap.centered {
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 8px;
}

.section-title-wrap.centered .title-accent {
  width: 48px;
  height: 3px;
  border-radius: 999px;
  background: linear-gradient(90deg, var(--loot-green), var(--accent));
}

.title-accent {
  flex-shrink: 0;
  width: 4px;
  border-radius: 4px;
  background: linear-gradient(180deg, var(--loot-green) 0%, var(--accent) 100%);
}

.section-title {
  width: 100%;
  text-align: center;
  color: var(--text);
  font-family: var(--font-display);
  font-size: clamp(22px, 3.2vw, 30px);
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: -0.02em;
}

.section-title.serif {
  font-family: var(--font-serif);
  font-weight: 400;
  font-size: clamp(24px, 3.8vw, 34px);
  letter-spacing: -0.01em;
}

.section-title.align-left {
  text-align: left;
}

.section-title-wrap.align-left .section-title {
  text-align: left;
}

@media (max-width: 768px) {
  .section-title-wrap {
    margin-bottom: 14px;
    gap: 10px;
  }

  .section-title {
    font-size: 18px;
    text-align: left;
  }

  .section-title.serif {
    font-size: 20px;
  }

  .section-title-wrap.centered {
    align-items: flex-start;
    text-align: left;
  }

  .section-title-wrap.centered .title-accent {
    width: 36px;
  }
}

@media (max-width: 430px) {
  .section-title-wrap {
    width: 100%;
    min-width: 0;
    overflow: visible;
  }

  .section-title {
    overflow: visible;
    text-overflow: unset;
    white-space: normal;
    word-break: break-word;
  }
}
</style>
