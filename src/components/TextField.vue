<script setup lang="ts">
import { computed, ref, useId, watch } from 'vue'
import '@mdi/font/css/materialdesignicons.css'
import LabelDisplay from './LabelDisplay.vue'

export type TextFieldState =
  | 'default'
  | 'focused'
  | 'filled'
  | 'error'
  | 'disabled'
  | 'disabled-filled'
  | 'type-ahead'
  | 'success'
  | 'invalid'
  | 'search'

const props = withDefaults(
  defineProps<{
    label?: string
    /** Hide the label when the field is used on its own, as in the search variants. */
    showLabel?: boolean
    required?: boolean
    /** Shows the support line under the label. */
    support?: boolean
    /** Copy for the support line. Shown when support is on. */
    supportLabel?: string
    modelValue?: string
    placeholder?: string
    state?: TextFieldState
    /** Suggestions shown under the field in the type-ahead state. */
    options?: string[]
  }>(),
  {
    label: 'Label display',
    showLabel: true,
    required: true,
    support: false,
    supportLabel: 'Subtext to',
    modelValue: '',
    placeholder: '',
    state: 'default',
    options: () => ['Value 1', 'Value 2'],
  },
)

const emit = defineEmits<{
  'update:modelValue': [value: string]
  search: [value: string]
  select: [value: string]
}>()

const inputId = useId()
const listId = useId()
const text = ref(props.modelValue)

watch(
  () => props.modelValue,
  (value) => {
    if (value !== text.value) text.value = value
  },
)

const disabled = computed(
  () => props.state === 'disabled' || props.state === 'disabled-filled',
)
const invalid = computed(() => props.state === 'error' || props.state === 'invalid')
const inputPlaceholder = computed(() => {
  if (props.placeholder) return props.placeholder
  if (props.state === 'search') return 'Search...'
  return ''
})

function onInput(event: Event) {
  const next = (event.target as HTMLInputElement).value
  text.value = next
  emit('update:modelValue', next)
}

function choose(option: string) {
  text.value = option
  emit('update:modelValue', option)
  emit('select', option)
}

function submitSearch() {
  emit('search', text.value)
}

function onKeydown(event: KeyboardEvent) {
  if (props.state === 'search' && event.key === 'Enter') {
    event.preventDefault()
    submitSearch()
  }
}
</script>

<template>
  <div class="wf-field">
    <LabelDisplay
      v-if="showLabel"
      :for-id="inputId"
      :label="label"
      :required="required"
      :support="support"
      :support-label="supportLabel"
    />
    <div class="wf-field__box">
      <div class="wf-field__control" :data-state="state">
        <input
          :id="inputId"
          class="wf-field__input"
          type="text"
          :value="text"
          :placeholder="inputPlaceholder"
          :disabled="disabled"
          :required="required && showLabel"
          :aria-invalid="invalid || undefined"
          :aria-label="showLabel ? undefined : label"
          :role="state === 'type-ahead' ? 'combobox' : undefined"
          :aria-expanded="state === 'type-ahead' ? true : undefined"
          :aria-controls="state === 'type-ahead' ? listId : undefined"
          :aria-autocomplete="state === 'type-ahead' ? 'list' : undefined"
          @input="onInput"
          @keydown="onKeydown"
        />
        <span v-if="state === 'type-ahead'" class="wf-field__dots" aria-hidden="true">
          <i /><i /><i />
        </span>
        <span
          v-else-if="state === 'success'"
          class="wf-field__status mdi mdi-check"
          data-kind="success"
          aria-hidden="true"
        />
        <span
          v-else-if="state === 'invalid'"
          class="wf-field__status mdi mdi-close"
          data-kind="invalid"
          aria-hidden="true"
        />
        <button
          v-else-if="state === 'search'"
          class="wf-field__search"
          type="button"
          aria-label="Search"
          @click="submitSearch"
        >
          <span class="mdi mdi-magnify" aria-hidden="true" />
        </button>
      </div>
      <ul
        v-if="state === 'type-ahead'"
        :id="listId"
        class="wf-field__menu"
        role="listbox"
        :aria-label="label"
      >
        <li v-for="option in options" :key="option" role="presentation">
          <button class="wf-field__option" type="button" role="option" @click="choose(option)">
            {{ option }}
          </button>
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.wf-field {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  max-width: 100%;
  width: 432px;
}

.wf-field__box {
  position: relative;
}

.wf-field__control {
  align-items: center;
  background: var(--color-neutral-white);
  border: 1px solid var(--color-border-primary);
  border-radius: var(--radius-sm);
  box-sizing: border-box;
  display: flex;
  height: 48px;
  padding: 0 var(--space-12);
}

.wf-field__control[data-state='focused'],
.wf-field__control[data-state='type-ahead'],
.wf-field__control[data-state='default']:focus-within,
.wf-field__control[data-state='filled']:focus-within {
  border-color: var(--color-border-focus);
  border-width: 2px;
}

.wf-field__control[data-state='error'],
.wf-field__control[data-state='invalid'] {
  border-color: var(--color-border-error);
  border-width: 2px;
}

.wf-field__control[data-state='success'] {
  border-color: var(--color-border-success);
  border-width: 2px;
}

.wf-field__control[data-state='disabled'],
.wf-field__control[data-state='disabled-filled'] {
  background: var(--color-surface-disabled);
}

.wf-field__control[data-state='search'] {
  overflow: hidden;
  padding: 0;
}

.wf-field__input {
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
  padding: 0;
  width: 100%;
}

.wf-field__input::placeholder {
  color: var(--color-text-body-secondary);
  opacity: 1;
}

.wf-field__control[data-state='disabled'] .wf-field__input,
.wf-field__control[data-state='disabled-filled'] .wf-field__input {
  color: var(--color-text-disabled);
  -webkit-text-fill-color: var(--color-text-disabled);
}

.wf-field__control[data-state='disabled'],
.wf-field__control[data-state='disabled-filled'] {
  cursor: not-allowed;
}

.wf-field__input:disabled {
  cursor: not-allowed;
}

.wf-field__control[data-state='search'] .wf-field__input {
  padding: 0 var(--space-12);
}

.wf-field__dots {
  display: flex;
  flex: 0 0 auto;
  gap: 4px;
}

.wf-field__dots i {
  border-radius: var(--radius-pill);
  display: block;
  height: 8px;
  width: 8px;
}

.wf-field__dots i:nth-child(1) {
  background: var(--color-primary-300);
}

.wf-field__dots i:nth-child(2) {
  background: var(--color-primary-400);
}

.wf-field__dots i:nth-child(3) {
  background: var(--color-icons-primary);
}

.wf-field__status {
  flex: 0 0 auto;
  font-size: 24px;
  height: 24px;
  line-height: 1;
  width: 24px;
}

.wf-field__status[data-kind='success'] {
  color: var(--color-icons-success);
}

.wf-field__status[data-kind='invalid'] {
  color: var(--color-text-body-primary);
}

.wf-field__search {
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

.wf-field__search .mdi {
  font-size: 20px;
  line-height: 1;
}

.wf-field__menu {
  background: var(--color-surface-primary);
  border-radius: var(--radius-sm);
  box-shadow: 0 2px 8px rgb(0 0 0 / 25%);
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 16px;
  left: 0;
  list-style: none;
  margin: 2px 0 0;
  padding: var(--space-12);
  position: absolute;
  right: 0;
  top: 100%;
  z-index: 1;
}

.wf-field__option {
  background: transparent;
  border: 0;
  color: var(--color-text-action);
  cursor: pointer;
  font-family: var(--font-family-body);
  font-size: var(--font-size-body-lg);
  font-weight: var(--font-weight-regular);
  letter-spacing: var(--letter-spacing-body);
  line-height: var(--line-height-body-lg);
  padding: 0;
  text-align: left;
  width: 100%;
}

.wf-field__option:focus {
  outline: none;
}

.wf-field__option:focus-visible {
  outline: 2px solid var(--color-border-focus);
  outline-offset: 2px;
}
</style>
