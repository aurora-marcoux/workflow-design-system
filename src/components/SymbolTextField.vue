<script setup lang="ts">
import { computed, ref, useId, watch } from 'vue'
import Label from './Label.vue'

export type SymbolTextFieldVariant = 'currency' | 'percentage'
export type SymbolTextFieldState = 'default' | 'focused' | 'error' | 'disabled'

const props = withDefaults(
  defineProps<{
    /** currency puts the symbol on the left. percentage puts it on the right. */
    variant?: SymbolTextFieldVariant
    /**
     * Chrome for the value. A value in the field is the filled look.
     * default still shows a focus ring when the field is actually focused.
     */
    state?: SymbolTextFieldState
    /** Text in the field. */
    value?: string
    /** Shows the label above the field. */
    showLabel?: boolean
    label?: string
    required?: boolean
  }>(),
  {
    variant: 'currency',
    state: 'default',
    value: '',
    showLabel: true,
    label: 'Label',
    required: true,
  },
)

const emit = defineEmits<{
  'update:value': [value: string]
}>()

const inputId = useId()
const text = ref(props.value)

watch(
  () => props.value,
  (value) => {
    if (value !== text.value) text.value = value
  },
)

const symbol = computed(() => (props.variant === 'percentage' ? '%' : '$'))
const disabled = computed(() => props.state === 'disabled')
const invalid = computed(() => props.state === 'error')

function onInput(event: Event) {
  const next = (event.target as HTMLInputElement).value
  text.value = next
  emit('update:value', next)
}
</script>

<template>
  <div class="wf-symbol" :data-variant="variant" :data-state="state">
    <Label
      v-if="showLabel"
      :for-id="inputId"
      :label="label"
      :required="required"
    />
    <div class="wf-symbol__control">
      <span v-if="variant === 'currency'" class="wf-symbol__mark" aria-hidden="true">{{ symbol }}</span>
      <input
        :id="inputId"
        class="wf-symbol__input"
        type="text"
        inputmode="decimal"
        :value="text"
        :disabled="disabled"
        :required="required && showLabel"
        :aria-invalid="invalid || undefined"
        :aria-label="showLabel ? undefined : label"
        @input="onInput"
      />
      <span v-if="variant === 'percentage'" class="wf-symbol__mark" aria-hidden="true">{{ symbol }}</span>
    </div>
  </div>
</template>

<style scoped>
.wf-symbol {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  max-width: 100%;
  width: 432px;
}

.wf-symbol__control {
  display: flex;
  width: 100%;
}

.wf-symbol__mark {
  align-items: center;
  background: var(--color-neutral-100);
  border: 1px solid var(--color-border-primary);
  box-sizing: border-box;
  color: var(--color-text-body-secondary);
  display: flex;
  flex: none;
  font-family: var(--font-family-body);
  font-size: var(--font-size-body-lg);
  font-weight: var(--font-weight-bold);
  height: 48px;
  letter-spacing: var(--letter-spacing-body);
  line-height: var(--line-height-body-lg);
  padding: 0 var(--space-12);
}

.wf-symbol[data-variant='currency'] .wf-symbol__mark {
  border-radius: var(--radius-sm) 0 0 var(--radius-sm);
  border-right-width: 0;
}

.wf-symbol[data-variant='percentage'] .wf-symbol__mark {
  border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
  border-left-width: 0;
}

.wf-symbol__input {
  background: var(--color-neutral-white);
  border: 1px solid var(--color-border-primary);
  box-sizing: border-box;
  color: var(--color-text-body-primary);
  flex: 1 1 auto;
  font-family: var(--font-family-body);
  font-size: var(--font-size-body-lg);
  font-weight: var(--font-weight-regular);
  height: 48px;
  letter-spacing: var(--letter-spacing-body);
  line-height: var(--line-height-body-lg);
  min-width: 0;
  outline: none;
  padding: 0 var(--space-12);
  width: 100%;
}

.wf-symbol[data-variant='currency'] .wf-symbol__input {
  border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
}

.wf-symbol[data-variant='percentage'] .wf-symbol__input {
  border-radius: var(--radius-sm) 0 0 var(--radius-sm);
}

.wf-symbol[data-state='focused'] .wf-symbol__input,
.wf-symbol[data-state='default'] .wf-symbol__input:focus {
  border-color: var(--color-border-focus);
  border-width: 2px;
}

.wf-symbol[data-state='error'] .wf-symbol__input {
  border-color: var(--color-border-error);
  border-width: 2px;
}

.wf-symbol[data-state='disabled'] .wf-symbol__input {
  background: var(--color-surface-disabled);
  color: var(--color-text-disabled);
  -webkit-text-fill-color: var(--color-text-disabled);
}

.wf-symbol[data-state='disabled'] .wf-symbol__input,
.wf-symbol[data-state='disabled'] .wf-symbol__mark {
  cursor: not-allowed;
}

.wf-symbol__input:disabled {
  cursor: not-allowed;
}
</style>
