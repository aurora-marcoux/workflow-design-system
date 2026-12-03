<script setup lang="ts">
import { computed, ref, useId, watch } from 'vue'
import '@mdi/font/css/materialdesignicons.css'
import Label from './Label.vue'

export type TextFieldVariant = 'default' | 'typeAhead' | 'phone' | 'symbol'
export type TextFieldState = 'default' | 'focused' | 'error' | 'disabled' | 'success'
export type TextFieldSymbolPosition = 'leading' | 'trailing'

const props = withDefaults(
  defineProps<{
    /** The kind of field. typeAhead suggests while typing. phone accepts a 10-digit number. symbol places a character on one side of the field. */
    variant?: TextFieldVariant
    state?: TextFieldState
    /** Text in the field. */
    value?: string
    placeholder?: string
    /** Suggestions offered while typing in a typeAhead field. */
    options?: string[]
    /** Character shown beside a symbol field, such as $ or %. */
    symbol?: string
    /** Which side of a symbol field the character sits on. */
    symbolPosition?: TextFieldSymbolPosition
    /** Shows the label above the field. */
    showLabel?: boolean
    label?: string
    required?: boolean
    /** Shows the support line under the label. */
    support?: boolean
    /** Copy for the support line. Shown when support is on. */
    supportLabel?: string
  }>(),
  {
    variant: 'default',
    state: 'default',
    value: '',
    placeholder: '',
    options: () => ['Value 1', 'Value 2'],
    symbol: '$',
    symbolPosition: 'leading',
    showLabel: true,
    label: 'Label',
    required: true,
    support: false,
    supportLabel: 'Support text here',
  },
)

const emit = defineEmits<{
  'update:value': [value: string]
  select: [value: string]
}>()

const phonePlaceholder = '(___) ___-____'

function formatPhone(value: string) {
  const digits = value.replace(/\D/g, '').slice(0, 10)
  if (digits.length === 0) return ''
  if (digits.length < 4) return `(${digits}`
  if (digits.length < 7) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`
}

const inputId = useId()
const listId = useId()
const inputEl = ref<HTMLInputElement | null>(null)

function shownValue(value: string) {
  return props.variant === 'phone' ? formatPhone(value) : value
}

const text = ref(shownValue(props.value))
const editing = ref(false)

watch(
  () => [props.value, props.variant] as const,
  () => {
    const next = shownValue(props.value)
    if (next !== text.value) text.value = next
  },
)

watch(
  () => [props.variant, props.state] as const,
  () => {
    if (props.variant !== 'typeAhead' || props.state === 'disabled' || props.state === 'success') {
      editing.value = false
    }
  },
)

const appearance = computed<TextFieldState>(() => props.state)
const disabled = computed(() => appearance.value === 'disabled')
const symbolField = computed(() => props.variant === 'symbol')
const invalid = computed(() => appearance.value === 'error')
const suggesting = computed(
  () =>
    props.variant === 'typeAhead' &&
    editing.value &&
    text.value.trim().length > 0 &&
    props.state !== 'disabled' &&
    props.state !== 'success',
)
const matches = computed(() => {
  const query = text.value.trim().toLowerCase()
  return props.options.filter((option) => option.toLowerCase().includes(query))
})
const inputPlaceholder = computed(() => {
  if (props.variant === 'phone') {
    if (disabled.value) return ''
    return props.placeholder || phonePlaceholder
  }
  return props.placeholder
})

function onInput(event: Event) {
  const raw = (event.target as HTMLInputElement).value
  const next = props.variant === 'phone' ? formatPhone(raw) : raw
  text.value = next
  editing.value = props.variant === 'typeAhead' && next.trim().length > 0
  emit('update:value', next)
  if (props.variant === 'phone' && inputEl.value) {
    const end = next.length
    requestAnimationFrame(() => inputEl.value?.setSelectionRange(end, end))
  }
}

function onFocus() {
  if (
    props.variant === 'typeAhead' &&
    text.value.trim() &&
    props.state !== 'disabled' &&
    props.state !== 'success'
  ) {
    editing.value = true
  }
}

function onBlur() {
  editing.value = false
}

function choose(option: string) {
  text.value = option
  editing.value = false
  emit('update:value', option)
  emit('select', option)
}

function onKeydown(event: KeyboardEvent) {
  if (props.variant !== 'phone' || disabled.value) return
  if (event.metaKey || event.ctrlKey || event.altKey) return
  const editingKey = ['Backspace', 'Delete', 'Tab', 'ArrowLeft', 'ArrowRight', 'Home', 'End']
  if (editingKey.includes(event.key)) return
  if (/^\d$/.test(event.key)) {
    const field = event.target as HTMLInputElement
    const selected = field.selectionStart !== field.selectionEnd
    if (text.value.replace(/\D/g, '').length >= 10 && !selected) event.preventDefault()
    return
  }
  event.preventDefault()
}
</script>

<template>
  <div class="wf-field">
    <Label
      v-if="showLabel"
      :for-id="inputId"
      :label="label"
      :required="required"
      :support="support"
      :support-label="supportLabel"
    />
    <div class="wf-field__box">
      <div
        class="wf-field__control"
        :data-variant="variant"
        :data-state="appearance"
        :data-symbol="symbolField ? symbolPosition : undefined"
      >
        <span v-if="symbolField && symbolPosition === 'leading'" class="wf-field__symbol">{{ symbol }}</span>
        <div class="wf-field__entry">
          <input
            :id="inputId"
            ref="inputEl"
            class="wf-field__input"
            :type="variant === 'phone' ? 'tel' : 'text'"
            :inputmode="variant === 'phone' ? 'numeric' : undefined"
            :autocomplete="variant === 'phone' ? 'tel-national' : undefined"
            :value="text"
            :placeholder="inputPlaceholder"
            :disabled="disabled"
            :required="required && showLabel"
            :aria-invalid="invalid || undefined"
            :aria-label="showLabel ? undefined : label"
            :role="variant === 'typeAhead' ? 'combobox' : undefined"
            :aria-expanded="variant === 'typeAhead' ? (suggesting ? 'true' : 'false') : undefined"
            :aria-controls="suggesting ? listId : undefined"
            :aria-autocomplete="variant === 'typeAhead' ? 'list' : undefined"
            @input="onInput"
            @focus="onFocus"
            @blur="onBlur"
            @keydown="onKeydown"
          />
          <span v-if="suggesting" class="wf-field__dots" role="status" aria-label="Loading">
            <i aria-hidden="true" /><i aria-hidden="true" /><i aria-hidden="true" />
          </span>
          <span
            v-else-if="appearance === 'success'"
            class="wf-field__status mdi mdi-check"
            data-kind="success"
            aria-hidden="true"
          />
          <span
            v-else-if="state === 'error' && variant === 'typeAhead'"
            class="wf-field__status mdi mdi-close"
            data-kind="error"
            aria-hidden="true"
          />
        </div>
        <span v-if="symbolField && symbolPosition === 'trailing'" class="wf-field__symbol">{{ symbol }}</span>
      </div>
      <ul
        v-if="suggesting && matches.length"
        :id="listId"
        class="wf-field__menu"
        role="listbox"
        :aria-label="label"
      >
        <li v-for="option in matches" :key="option" role="presentation">
          <button
            class="wf-field__option"
            type="button"
            role="option"
            @mousedown.prevent
            @click="choose(option)"
          >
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
.wf-field__control[data-state='default']:focus-within {
  border-color: var(--color-border-focus);
  border-width: 2px;
}

.wf-field__control[data-state='error'] {
  border-color: var(--color-border-error);
  border-width: 2px;
}

.wf-field__control[data-state='success'] {
  border-color: var(--color-border-success);
  border-width: 2px;
}

.wf-field__control[data-state='disabled'] {
  background: var(--color-surface-disabled);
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

.wf-field__control[data-variant='phone'] .wf-field__input::placeholder {
  color: var(--color-neutral-400);
}

.wf-field__entry {
  display: contents;
}

.wf-field__symbol {
  align-items: center;
  background: var(--color-neutral-100);
  border: 1px solid var(--color-border-primary);
  box-sizing: border-box;
  color: var(--color-text-body-secondary);
  display: flex;
  flex: 0 0 auto;
  font-family: var(--font-family-body);
  font-size: var(--font-size-body-lg);
  font-weight: var(--font-weight-bold);
  height: 48px;
  letter-spacing: var(--letter-spacing-body);
  line-height: var(--line-height-body-lg);
  padding: 0 var(--space-12);
}

.wf-field__control[data-variant='symbol'],
.wf-field__control[data-variant='symbol'][data-state='focused'],
.wf-field__control[data-variant='symbol'][data-state='error'],
.wf-field__control[data-variant='symbol'][data-state='success'],
.wf-field__control[data-variant='symbol'][data-state='disabled'],
.wf-field__control[data-variant='symbol'][data-state='default']:focus-within {
  background: transparent;
  border: 0;
  border-radius: 0;
  padding: 0;
}

.wf-field__control[data-variant='symbol'] .wf-field__entry {
  align-items: center;
  background: var(--color-neutral-white);
  border: 1px solid var(--color-border-primary);
  box-sizing: border-box;
  display: flex;
  flex: 1 1 auto;
  height: 48px;
  min-width: 0;
  padding: 0 var(--space-12);
}

.wf-field__control[data-variant='symbol'][data-symbol='leading'] .wf-field__symbol {
  border-radius: var(--radius-sm) 0 0 var(--radius-sm);
  border-right-width: 0;
}

.wf-field__control[data-variant='symbol'][data-symbol='leading'] .wf-field__entry {
  border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
}

.wf-field__control[data-variant='symbol'][data-symbol='trailing'] .wf-field__entry {
  border-radius: var(--radius-sm) 0 0 var(--radius-sm);
}

.wf-field__control[data-variant='symbol'][data-symbol='trailing'] .wf-field__symbol {
  border-left-width: 0;
  border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
}

.wf-field__control[data-variant='symbol'][data-state='focused'] .wf-field__entry,
.wf-field__control[data-variant='symbol'][data-state='default']:focus-within .wf-field__entry {
  border-color: var(--color-border-focus);
  border-width: 2px;
}

.wf-field__control[data-variant='symbol'][data-state='error'] .wf-field__entry {
  border-color: var(--color-border-error);
  border-width: 2px;
}

.wf-field__control[data-variant='symbol'][data-state='success'] .wf-field__entry {
  border-color: var(--color-border-success);
  border-width: 2px;
}

.wf-field__control[data-variant='symbol'][data-state='disabled'] .wf-field__entry {
  background: var(--color-surface-disabled);
}

.wf-field__control[data-state='disabled'] .wf-field__input {
  color: var(--color-text-disabled);
  -webkit-text-fill-color: var(--color-text-disabled);
}

.wf-field__control[data-state='disabled'] {
  cursor: not-allowed;
}

.wf-field__input:disabled {
  cursor: not-allowed;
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

.wf-field__status[data-kind='error'] {
  color: var(--color-text-body-primary);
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
