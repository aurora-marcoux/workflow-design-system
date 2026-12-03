<script setup lang="ts">
import { ref, watch } from 'vue'
import check from '../assets/icons/check.svg'
import checkMobile from '../assets/icons/check-mobile.svg'

export type CheckboxVariant = 'default' | 'mobile'
export type CheckboxState = 'default' | 'disabled' | 'focused'

const props = withDefaults(
  defineProps<{
    /** Default is the 20px box. Mobile is a 48px target around a 24px box. */
    variant?: CheckboxVariant
    /** Whether the box is checked. */
    checked?: boolean
    /**
     * Default is the resting box. Disabled grays it out and blocks changes.
     * Focused pins the focus ring so it can be reviewed without the keyboard.
     */
    state?: CheckboxState
    /** Shows the label beside the box. */
    showLabel?: boolean
    /** The label. It stays the accessible name when the label is hidden. */
    label?: string
  }>(),
  {
    variant: 'default',
    checked: false,
    state: 'default',
    showLabel: true,
    label: 'Text',
  },
)

const emit = defineEmits<{
  'update:checked': [value: boolean]
  change: [value: boolean]
}>()

const selected = ref(props.checked)

watch(
  () => props.checked,
  (value) => {
    selected.value = value
  },
)

const mark = () => (props.variant === 'mobile' ? checkMobile : check)

function onChange(event: Event) {
  const next = (event.target as HTMLInputElement).checked
  selected.value = next
  emit('update:checked', next)
  emit('change', next)
}
</script>

<template>
  <label
    class="wf-checkbox"
    :data-variant="variant"
    :data-state="state"
    :data-checked="selected ? 'true' : 'false'"
  >
    <span class="wf-checkbox__control">
      <input
        class="wf-checkbox__input"
        type="checkbox"
        :checked="selected"
        :disabled="state === 'disabled'"
        :aria-label="showLabel ? undefined : label"
        @change="onChange"
      />
      <span class="wf-checkbox__box" aria-hidden="true">
        <img v-if="selected" class="wf-checkbox__check" :src="mark()" alt="" />
      </span>
    </span>
    <span v-if="showLabel" class="wf-checkbox__label">{{ label }}</span>
  </label>
</template>

<style scoped>
.wf-checkbox {
  align-items: center;
  color: var(--color-text-body-primary);
  cursor: pointer;
  display: inline-flex;
  gap: var(--space-8);
  max-width: 100%;
}

.wf-checkbox[data-variant='mobile'] {
  gap: 0;
}

.wf-checkbox[data-state='disabled'] {
  color: var(--color-text-disabled);
  cursor: not-allowed;
}

.wf-checkbox__control {
  align-items: center;
  display: inline-flex;
  flex: none;
  justify-content: center;
  position: relative;
}

.wf-checkbox[data-variant='mobile'] .wf-checkbox__control {
  height: 48px;
  width: 48px;
}

.wf-checkbox__input {
  border: 0;
  clip: rect(0 0 0 0);
  height: 1px;
  margin: -1px;
  overflow: hidden;
  padding: 0;
  position: absolute;
  white-space: nowrap;
  width: 1px;
}

.wf-checkbox__input:focus {
  outline: none;
}

.wf-checkbox__box {
  align-items: center;
  background: var(--color-surface-primary);
  border: 1px solid var(--color-border-primary);
  border-radius: var(--radius-sm);
  box-sizing: border-box;
  display: flex;
  flex: none;
  height: 20px;
  justify-content: center;
  overflow: hidden;
  width: 20px;
}

.wf-checkbox[data-variant='mobile'] .wf-checkbox__box {
  height: 24px;
  width: 24px;
}

.wf-checkbox[data-checked='true'] .wf-checkbox__box {
  background: var(--color-text-action);
  border-width: 0;
}

.wf-checkbox[data-state='disabled'] .wf-checkbox__box {
  background: var(--color-surface-disabled);
  border-color: var(--color-border-disabled);
}

.wf-checkbox[data-state='disabled'][data-checked='true'] .wf-checkbox__box {
  border-width: 0;
}

.wf-checkbox__input:focus-visible + .wf-checkbox__box,
.wf-checkbox[data-state='focused'] .wf-checkbox__box {
  outline: 2px solid var(--color-border-focus);
  outline-offset: 2px;
}

.wf-checkbox__check {
  display: block;
  flex: none;
}

.wf-checkbox__label {
  font-family: var(--font-family-body);
  font-size: var(--font-size-body-lg);
  font-weight: var(--font-weight-regular);
  letter-spacing: var(--letter-spacing-body);
  line-height: var(--line-height-body-lg);
  min-width: 0;
}
</style>
