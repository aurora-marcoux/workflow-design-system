<script setup lang="ts">
import { ref, watch } from 'vue'

export type ToggleState = 'active' | 'hover' | 'press' | 'focus'

const props = withDefaults(
  defineProps<{
    /** Whether the switch is on. */
    checked?: boolean
    /**
     * Active is the resting switch. Hover, press, and focus pin those looks
     * so they can be reviewed without the pointer.
     */
    state?: ToggleState
    /** Shows the label to the right of the switch. */
    showLabel?: boolean
    /** The label. It stays the accessible name when the label is hidden. */
    label?: string
  }>(),
  {
    checked: false,
    state: 'active',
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

function onChange(event: Event) {
  const next = (event.target as HTMLInputElement).checked
  selected.value = next
  emit('update:checked', next)
  emit('change', next)
}
</script>

<template>
  <label class="wf-toggle" :data-state="state" :data-on="selected ? 'true' : 'false'">
    <span class="wf-toggle__control">
      <input
        class="wf-toggle__input"
        type="checkbox"
        role="switch"
        :checked="selected"
        :aria-label="showLabel ? undefined : label"
        @change="onChange"
      />
      <span class="wf-toggle__track" aria-hidden="true">
        <span class="wf-toggle__thumb" />
      </span>
    </span>
    <span v-if="showLabel" class="wf-toggle__label">{{ label }}</span>
  </label>
</template>

<style scoped>
.wf-toggle {
  align-items: center;
  color: var(--color-text-body-primary);
  cursor: pointer;
  display: inline-flex;
  gap: var(--space-8);
  max-width: 100%;
}

.wf-toggle__control {
  align-items: center;
  display: inline-flex;
  flex: none;
  height: 24px;
  justify-content: center;
  position: relative;
  width: 48px;
}

.wf-toggle__input {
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

.wf-toggle__input:focus {
  outline: none;
}

.wf-toggle__track {
  background: var(--color-neutral-200);
  border-radius: var(--radius-pill);
  box-sizing: border-box;
  display: block;
  height: 24px;
  position: relative;
  width: 48px;
}

.wf-toggle__thumb {
  background: var(--color-surface-primary);
  border-radius: var(--radius-pill);
  box-shadow: var(--shadow-md);
  height: 20px;
  left: 4px;
  position: absolute;
  top: 2px;
  width: 20px;
}

.wf-toggle[data-on='true'] .wf-toggle__track {
  background: var(--color-surface-current);
}

.wf-toggle[data-on='true'] .wf-toggle__thumb {
  box-shadow: var(--shadow-sm);
  left: 24px;
}

.wf-toggle[data-state='hover'] .wf-toggle__track,
.wf-toggle[data-state='press'] .wf-toggle__track,
.wf-toggle[data-state='active']:hover .wf-toggle__track,
.wf-toggle[data-state='active']:active .wf-toggle__track {
  background: #a4bbe8;
  box-shadow: inset 0 0 0 1px #dee9fc;
}

.wf-toggle[data-on='true'][data-state='hover'] .wf-toggle__track,
.wf-toggle[data-on='true'][data-state='active']:hover .wf-toggle__track {
  background: var(--color-surface-secondary);
  box-shadow: inset 0 0 0 1px var(--color-surface-secondary);
}

.wf-toggle[data-on='true'][data-state='press'] .wf-toggle__track,
.wf-toggle[data-on='true'][data-state='active']:active .wf-toggle__track {
  background: var(--color-primary-700);
  box-shadow: none;
}

.wf-toggle[data-state='focus'] .wf-toggle__track,
.wf-toggle[data-state='active'] .wf-toggle__input:focus-visible + .wf-toggle__track {
  background: #dee9fc;
  box-shadow: none;
  outline: 2px solid var(--color-surface-current);
  outline-offset: 2px;
}

.wf-toggle[data-on='true'][data-state='focus'] .wf-toggle__track,
.wf-toggle[data-on='true'][data-state='active'] .wf-toggle__input:focus-visible + .wf-toggle__track {
  background: var(--color-surface-current);
}

.wf-toggle[data-state='hover'] .wf-toggle__thumb,
.wf-toggle[data-state='press'] .wf-toggle__thumb,
.wf-toggle[data-state='focus'] .wf-toggle__thumb,
.wf-toggle[data-state='active']:hover .wf-toggle__thumb,
.wf-toggle[data-state='active']:active .wf-toggle__thumb,
.wf-toggle[data-state='active']:has(.wf-toggle__input:focus-visible) .wf-toggle__thumb {
  box-shadow: none;
  height: 16px;
  top: 4px;
  width: 16px;
}

.wf-toggle[data-on='true'][data-state='hover'] .wf-toggle__thumb,
.wf-toggle[data-on='true'][data-state='press'] .wf-toggle__thumb,
.wf-toggle[data-on='true'][data-state='focus'] .wf-toggle__thumb,
.wf-toggle[data-on='true'][data-state='active']:hover .wf-toggle__thumb,
.wf-toggle[data-on='true'][data-state='active']:active .wf-toggle__thumb,
.wf-toggle[data-on='true'][data-state='active']:has(.wf-toggle__input:focus-visible) .wf-toggle__thumb {
  left: 28px;
}

.wf-toggle__label {
  font-family: var(--font-family-body);
  font-size: var(--font-size-body-lg);
  font-weight: var(--font-weight-regular);
  letter-spacing: var(--letter-spacing-body);
  line-height: var(--line-height-body-lg);
  min-width: 0;
}
</style>
