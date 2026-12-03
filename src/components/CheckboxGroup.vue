<script setup lang="ts">
import { ref, useId, watch } from 'vue'
import Checkbox from './Checkbox.vue'
import LabelDisplay from './LabelDisplay.vue'

export type CheckboxGroupOption = {
  label: string
  value: string
}

const props = withDefaults(
  defineProps<{
    /** Shows the label above the checkboxes. */
    showLabel?: boolean
    label?: string
    /** Draws the required asterisk. */
    required?: boolean
    /** Shows the support line under the label. */
    support?: boolean
    /** Copy for the support line. Shown when support is on. */
    supportLabel?: string
    /** The checkboxes under the label. */
    options?: CheckboxGroupOption[]
    /** Values of the checked boxes. */
    value?: string[]
  }>(),
  {
    showLabel: true,
    label: 'Label display',
    required: true,
    support: false,
    supportLabel: 'Support text here',
    options: () => [
      { label: 'Text', value: '1' },
      { label: 'Text', value: '2' },
      { label: 'Text', value: '3' },
      { label: 'Text', value: '4' },
      { label: 'Text', value: '5' },
    ],
    value: () => [],
  },
)

const emit = defineEmits<{
  'update:value': [value: string[]]
  change: [value: string[]]
}>()

const labelId = useId()
const requiredId = useId()
const selected = ref<string[]>([...props.value])

watch(
  () => props.value,
  (value) => {
    selected.value = [...value]
  },
)

function checked(value: string) {
  return selected.value.includes(value)
}

function toggle(value: string, next: boolean) {
  const without = selected.value.filter((item) => item !== value)
  selected.value = next ? [...without, value] : without
  emit('update:value', selected.value)
  emit('change', selected.value)
}
</script>

<template>
  <div
    class="wf-checkbox-group"
    role="group"
    :aria-labelledby="showLabel ? (required ? `${labelId} ${requiredId}` : labelId) : undefined"
    :aria-label="showLabel ? undefined : required ? `${label}, required` : label"
  >
    <span v-if="required" :id="requiredId" class="wf-checkbox-group__required">required</span>
    <LabelDisplay
      v-if="showLabel"
      :id="labelId"
      :label="label"
      :required="required"
      :support="support"
      :support-label="supportLabel"
    />
    <div class="wf-checkbox-group__options">
      <Checkbox
        v-for="option in options"
        :key="option.value"
        :label="option.label"
        :checked="checked(option.value)"
        @change="toggle(option.value, $event)"
      />
    </div>
  </div>
</template>

<style scoped>
.wf-checkbox-group {
  align-items: flex-start;
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  max-width: 100%;
  position: relative;
  width: fit-content;
}

.wf-checkbox-group__required {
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

.wf-checkbox-group__options {
  display: flex;
  flex-direction: column;
  gap: var(--space-8);
}
</style>
