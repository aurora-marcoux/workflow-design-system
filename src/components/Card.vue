<script setup lang="ts">
import chevron from '../assets/icons/chevron-right.svg'

withDefaults(
  defineProps<{
    /** The heading on the card. */
    title?: string
  }>(),
  {
    title: 'My system',
  },
)
</script>

<template>
  <section class="wf-card">
    <div class="wf-card__head">
      <h2 class="wf-card__title wf-h6">{{ title }}</h2>
      <span class="wf-card__chevron" aria-hidden="true">
        <img :src="chevron" alt="" />
      </span>
    </div>
    <div class="wf-card__body">
      <slot />
    </div>
  </section>
</template>

<style scoped>
.wf-card {
  background: var(--color-surface-primary);
  box-shadow: 0 2px 4px rgb(0 0 0 / 16%);
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: var(--space-8);
  max-width: 100%;
  padding: var(--space-16);
  width: fit-content;
}

.wf-card__head {
  align-items: center;
  display: flex;
  gap: var(--space-16);
  width: 100%;
}

.wf-card__title {
  flex: 1 1 auto;
  margin: 0;
  min-width: 0;
}

.wf-card__chevron {
  flex: 0 0 auto;
  transform: rotate(-90deg);
}

.wf-card__chevron img {
  display: block;
}
</style>
