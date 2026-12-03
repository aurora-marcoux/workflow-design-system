<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'

const props = withDefaults(
  defineProps<{
    /** How many tabs are in the rail. */
    count?: number
    /** Index of the selected tab. */
    value?: number
  }>(),
  {
    count: 3,
    value: 0,
  },
)

const emit = defineEmits<{
  'update:value': [value: number]
}>()

const buttons = ref<HTMLButtonElement[]>([])

function tabCount(count: number) {
  const next = Math.floor(count)
  if (!Number.isFinite(next)) return 1
  return Math.min(8, Math.max(1, next))
}

const total = computed(() => tabCount(props.count))
const labels = computed(() => Array.from({ length: total.value }, (_, index) => `Label ${index + 1}`))
const selected = ref(0)

function place(index: number) {
  return Math.min(total.value - 1, Math.max(0, Math.floor(index) || 0))
}

watch(
  () => [props.value, total.value] as const,
  () => {
    selected.value = place(props.value)
  },
  { immediate: true },
)

function setButton(index: number, element: unknown) {
  if (element instanceof HTMLButtonElement) buttons.value[index] = element
}

function select(index: number, moveFocus = false) {
  const next = place(index)
  selected.value = next
  emit('update:value', next)
  if (moveFocus) {
    nextTick(() => buttons.value[next]?.focus())
  }
}

function onKeydown(event: KeyboardEvent, index: number) {
  const last = total.value - 1
  if (event.key === 'ArrowRight') {
    event.preventDefault()
    select(index === last ? 0 : index + 1, true)
  } else if (event.key === 'ArrowLeft') {
    event.preventDefault()
    select(index === 0 ? last : index - 1, true)
  } else if (event.key === 'Home') {
    event.preventDefault()
    select(0, true)
  } else if (event.key === 'End') {
    event.preventDefault()
    select(last, true)
  }
}
</script>

<template>
  <div class="wf-tabs" role="tablist" aria-label="Tabs">
    <button
      v-for="(label, index) in labels"
      :key="label"
      :ref="(element) => setButton(index, element)"
      class="wf-tab"
      type="button"
      role="tab"
      :aria-selected="index === selected"
      :tabindex="index === selected ? 0 : -1"
      @click="select(index)"
      @keydown="onKeydown($event, index)"
    >
      {{ label }}
    </button>
  </div>
</template>

<style scoped>
.wf-tabs {
  align-items: center;
  border-bottom: 1px solid var(--color-neutral-300);
  display: flex;
  max-width: 100%;
  width: max-content;
}

.wf-tab {
  appearance: none;
  background: transparent;
  border: 0;
  color: var(--color-text-body-secondary);
  cursor: pointer;
  font-family: var(--font-family-body);
  font-size: var(--font-size-body-lg);
  font-weight: var(--font-weight-bold);
  letter-spacing: var(--letter-spacing-body);
  line-height: var(--line-height-body-lg);
  margin: 0 0 -1px;
  padding: var(--space-8) var(--space-16);
  position: relative;
}

.wf-tab[aria-selected='true'] {
  color: var(--color-text-body-primary);
}

.wf-tab[aria-selected='true']::after {
  background: var(--color-border-action);
  bottom: -1px;
  content: '';
  height: 2px;
  left: 0;
  position: absolute;
  right: 0;
}

.wf-tab:focus {
  outline: none;
}

.wf-tab:focus-visible {
  outline: 2px solid var(--color-border-focus);
  outline-offset: 2px;
}
</style>
