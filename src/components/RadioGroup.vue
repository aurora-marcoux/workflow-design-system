<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, useId, watch } from 'vue'
import LabelDisplay from './LabelDisplay.vue'
import Radio from './Radio.vue'

export type RadioGroupOption = {
  label: string
  value: string
}

const props = withDefaults(
  defineProps<{
    /** Shows the label above the radios. */
    showLabel?: boolean
    label?: string
    /** Draws the required asterisk. */
    required?: boolean
    /** Shows the support line under the label. */
    support?: boolean
    /** Copy for the support line. Shown when support is on. */
    supportLabel?: string
    /** The radios under the label. */
    options?: RadioGroupOption[]
    /** Value of the selected radio. Empty selects none. */
    value?: string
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
    value: '',
  },
)

const emit = defineEmits<{
  'update:value': [value: string]
  change: [value: string]
}>()

const root = ref<HTMLElement | null>(null)
const labelId = useId()
const groupName = useId()
const selected = ref(props.value)

watch(
  () => props.value,
  (value) => {
    selected.value = value
  },
)

function choose(value: string, next: boolean) {
  if (!next) return
  selected.value = value
  emit('update:value', value)
  emit('change', value)
}

function restore() {
  selected.value = props.value
}

onMounted(() => root.value?.addEventListener('wf-restore', restore))
onBeforeUnmount(() => root.value?.removeEventListener('wf-restore', restore))
</script>

<template>
  <div
    ref="root"
    class="wf-radio-group"
    role="radiogroup"
    :aria-labelledby="showLabel ? labelId : undefined"
    :aria-label="showLabel ? undefined : label"
    :aria-required="required ? 'true' : undefined"
  >
    <LabelDisplay
      v-if="showLabel"
      :id="labelId"
      :label="label"
      :required="required"
      :support="support"
      :support-label="supportLabel"
    />
    <div class="wf-radio-group__options">
      <Radio
        v-for="option in options"
        :key="option.value"
        :name="groupName"
        :label="option.label"
        :selected="selected === option.value"
        @change="choose(option.value, $event)"
      />
    </div>
  </div>
</template>

<style scoped>
.wf-radio-group {
  align-items: flex-start;
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  max-width: 100%;
  width: fit-content;
}

.wf-radio-group__options {
  display: flex;
  flex-direction: column;
  gap: var(--space-8);
}
</style>
