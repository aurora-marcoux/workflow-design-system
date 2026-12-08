<script setup lang="ts">
import { computed, ref, watch } from 'vue'

const props = withDefaults(
  defineProps<{
    /** How many steps are in the row. */
    count?: number
    /** Index of the present step. Steps before it are past, and steps after it are future. */
    value?: number
  }>(),
  {
    count: 5,
    value: 0,
  },
)

function stepCount(count: number) {
  const next = Math.floor(count)
  if (!Number.isFinite(next)) return 1
  return Math.min(8, Math.max(1, next))
}

const total = computed(() => stepCount(props.count))
const labels = computed(() => Array.from({ length: total.value }, () => 'Label'))
const current = ref(0)

function place(index: number) {
  return Math.min(total.value - 1, Math.max(0, Math.floor(index) || 0))
}

watch(
  () => [props.value, total.value] as const,
  () => {
    current.value = place(props.value)
  },
  { immediate: true },
)

function position(index: number) {
  if (total.value === 1) return 'only'
  if (index === 0) return 'first'
  if (index === total.value - 1) return 'last'
  return 'middle'
}

function progress(index: number) {
  if (index < current.value) return 'past'
  if (index === current.value) return 'present'
  return 'future'
}
</script>

<template>
  <ol class="wf-stepper" aria-label="Stepper">
    <li
      v-for="(label, index) in labels"
      :key="index"
      class="wf-step"
      :data-position="position(index)"
      :data-progress="progress(index)"
      :aria-current="progress(index) === 'present' ? 'step' : undefined"
    >
      <span class="wf-step__face">
        <span class="wf-step__label">{{ label }}</span>
      </span>
    </li>
  </ol>
</template>

<style scoped>
.wf-stepper {
  --wf-step-arrow: 16px;
  --wf-step-gap: 10px;
  display: flex;
  list-style: none;
  margin: 0;
  padding: 0;
  width: 100%;
}

.wf-step {
  display: flex;
  flex: 1 1 0;
  min-width: 0;
}

.wf-step + .wf-step {
  margin-left: calc(var(--wf-step-gap) - var(--wf-step-arrow));
}

.wf-step__face {
  align-items: center;
  box-sizing: border-box;
  display: flex;
  flex: 1 1 auto;
  height: 40px;
  justify-content: center;
  min-width: 0;
}

.wf-step[data-position='first'] .wf-step__face {
  clip-path: polygon(
    0 0,
    calc(100% - var(--wf-step-arrow)) 0,
    100% 50%,
    calc(100% - var(--wf-step-arrow)) 100%,
    0 100%
  );
  padding: 0 calc(var(--wf-step-arrow) + var(--space-8)) 0 var(--space-8);
}

.wf-step[data-position='middle'] .wf-step__face {
  clip-path: polygon(
    0 0,
    calc(100% - var(--wf-step-arrow)) 0,
    100% 50%,
    calc(100% - var(--wf-step-arrow)) 100%,
    0 100%,
    var(--wf-step-arrow) 50%
  );
  padding: 0 calc(var(--wf-step-arrow) + var(--space-8)) 0 calc(var(--wf-step-arrow) + var(--space-8));
}

.wf-step[data-position='last'] .wf-step__face {
  clip-path: polygon(
    0 0,
    100% 0,
    100% 100%,
    0 100%,
    var(--wf-step-arrow) 50%
  );
  padding: 0 var(--space-8) 0 calc(var(--wf-step-arrow) + var(--space-8));
}

.wf-step[data-position='only'] .wf-step__face {
  padding: 0 var(--space-8);
}

.wf-step[data-progress='past'] .wf-step__face {
  background: var(--color-surface-secondary);
  color: var(--color-neutral-white);
}

.wf-step[data-progress='present'] .wf-step__face {
  background: var(--color-surface-current);
  color: var(--color-neutral-white);
}

.wf-step[data-progress='future'] .wf-step__face {
  background: var(--color-surface-disabled);
  color: var(--color-text-disabled);
}

.wf-step__label {
  font-family: var(--font-family-body);
  font-size: var(--font-size-body-md);
  font-weight: var(--font-weight-bold);
  letter-spacing: var(--letter-spacing-body);
  line-height: var(--line-height-body-md);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
