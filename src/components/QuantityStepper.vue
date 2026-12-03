<script setup lang="ts">
import { ref, watch } from 'vue'
import '@mdi/font/css/materialdesignicons.css'

const props = withDefaults(
  defineProps<{
    /** The count. Zero rests the decrease button. */
    value?: number
    /** Blocks both buttons. */
    disabled?: boolean
  }>(),
  {
    value: 0,
    disabled: false,
  },
)

const emit = defineEmits<{
  'update:value': [value: number]
}>()

const count = ref(Math.max(0, props.value))

watch(
  () => props.value,
  (value) => {
    const next = Math.max(0, value)
    if (next !== count.value) count.value = next
  },
)

function change(next: number) {
  if (props.disabled) return
  const value = Math.max(0, next)
  count.value = value
  emit('update:value', value)
}
</script>

<template>
  <div class="wf-qty" role="group" aria-label="Quantity" :data-disabled="disabled ? 'true' : 'false'">
    <button
      class="wf-qty__button"
      type="button"
      :data-active="!disabled && count > 0 ? 'true' : 'false'"
      :disabled="disabled || count === 0"
      aria-label="Decrease"
      @click="change(count - 1)"
    >
      <span class="wf-qty__icon mdi mdi-minus" aria-hidden="true" />
    </button>
    <span class="wf-qty__value" :data-empty="count === 0 ? 'true' : 'false'">{{ count }}</span>
    <button
      class="wf-qty__button"
      type="button"
      :data-active="disabled ? 'false' : 'true'"
      :disabled="disabled"
      aria-label="Increase"
      @click="change(count + 1)"
    >
      <span class="wf-qty__icon mdi mdi-plus" aria-hidden="true" />
    </button>
  </div>
</template>

<style scoped>
.wf-qty {
  align-items: stretch;
  border-radius: var(--radius-sm);
  box-shadow: inset 0 0 0 1px var(--color-border-primary);
  display: inline-flex;
  height: 48px;
  justify-self: start;
  overflow: hidden;
  width: 144px;
}

.wf-qty__button {
  align-items: center;
  background: var(--color-surface-disabled);
  border: 0;
  color: var(--color-text-disabled);
  cursor: pointer;
  display: flex;
  flex: none;
  height: 48px;
  justify-content: center;
  padding: 0;
  width: 48px;
}

.wf-qty__button[data-active='true'] {
  background: var(--color-primary-100);
  color: var(--color-icons-primary);
}

.wf-qty__button:disabled {
  cursor: not-allowed;
  opacity: 1;
}

.wf-qty__button:focus {
  outline: none;
}

.wf-qty__button:focus-visible {
  outline: 2px solid var(--color-border-focus);
  outline-offset: -4px;
}

.wf-qty__icon {
  font-size: 24px;
  height: 24px;
  line-height: 1;
  width: 24px;
}

.wf-qty__value {
  align-items: center;
  background: var(--color-neutral-white);
  box-shadow:
    inset 1px 0 0 var(--color-border-primary),
    inset -1px 0 0 var(--color-border-primary);
  box-sizing: border-box;
  color: var(--color-text-body-primary);
  display: flex;
  flex: none;
  font-family: var(--font-family-heading);
  font-size: var(--font-size-heading-h6);
  font-weight: var(--font-weight-semibold);
  justify-content: center;
  letter-spacing: var(--letter-spacing-heading);
  line-height: var(--line-height-heading-h6);
  width: 48px;
}

.wf-qty__value[data-empty='true'] {
  color: var(--color-text-disabled);
}
</style>
