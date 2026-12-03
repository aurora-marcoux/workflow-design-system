<script setup lang="ts">
import { computed, ref, useId, watch } from 'vue'
import '@mdi/font/css/materialdesignicons.css'

export type SearchState = 'default' | 'focused' | 'disabled'

const props = withDefaults(
  defineProps<{
    state?: SearchState
    /** Text in the field. */
    value?: string
    placeholder?: string
    /** Accessible name for the field. */
    label?: string
  }>(),
  {
    state: 'default',
    value: '',
    placeholder: 'Search...',
    label: 'Search',
  },
)

const emit = defineEmits<{
  'update:value': [value: string]
  search: [value: string]
}>()

const inputId = useId()
const text = ref(props.value)

watch(
  () => props.value,
  (value) => {
    if (value !== text.value) text.value = value
  },
)

const disabled = computed(() => props.state === 'disabled')

function onInput(event: Event) {
  text.value = (event.target as HTMLInputElement).value
  emit('update:value', text.value)
}

function submit() {
  if (disabled.value) return
  emit('search', text.value)
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Enter') {
    event.preventDefault()
    submit()
  }
}
</script>

<template>
  <div class="wf-search" :data-state="state">
    <input
      :id="inputId"
      class="wf-search__input"
      type="text"
      :value="text"
      :placeholder="placeholder"
      :disabled="disabled"
      :aria-label="label"
      @input="onInput"
      @keydown="onKeydown"
    />
    <button class="wf-search__button" type="button" aria-label="Search" :disabled="disabled" @click="submit">
      <span class="mdi mdi-magnify" aria-hidden="true" />
    </button>
  </div>
</template>

<style scoped>
.wf-search {
  align-items: center;
  background: var(--color-neutral-white);
  border: 1px solid var(--color-border-primary);
  border-radius: var(--radius-sm);
  box-sizing: border-box;
  display: flex;
  height: 48px;
  max-width: 100%;
  overflow: hidden;
  width: 432px;
}

.wf-search[data-state='focused'],
.wf-search[data-state='default']:focus-within {
  border-color: var(--color-border-focus);
  border-width: 2px;
}

.wf-search[data-state='disabled'] {
  background: var(--color-surface-disabled);
  cursor: not-allowed;
}

.wf-search__input {
  background: transparent;
  border: 0;
  color: var(--color-text-body-primary);
  flex: 1 1 auto;
  font-family: var(--font-family-body);
  font-size: var(--font-size-body-lg);
  font-weight: var(--font-weight-regular);
  letter-spacing: var(--letter-spacing-body);
  line-height: var(--line-height-body-lg);
  min-width: 0;
  outline: none;
  padding: 0 var(--space-12);
  width: 100%;
}

.wf-search__input::placeholder {
  color: var(--color-text-body-secondary);
  opacity: 1;
}

.wf-search[data-state='disabled'] .wf-search__input {
  color: var(--color-text-disabled);
  cursor: not-allowed;
  -webkit-text-fill-color: var(--color-text-disabled);
}

.wf-search__input:disabled {
  cursor: not-allowed;
}

.wf-search__button {
  align-items: center;
  background: var(--color-text-action);
  border: 0;
  color: var(--color-neutral-white);
  cursor: pointer;
  display: inline-flex;
  flex: 0 0 48px;
  height: 100%;
  justify-content: center;
  padding: 0;
  width: 48px;
}

.wf-search__button:disabled {
  background: var(--color-surface-disabled);
  color: var(--color-text-disabled);
  cursor: not-allowed;
}

.wf-search__button .mdi {
  font-size: 20px;
  line-height: 1;
}

.wf-search__button:focus {
  outline: none;
}

.wf-search__button:focus-visible {
  outline: 2px solid var(--color-border-focus);
  outline-offset: -2px;
}
</style>
