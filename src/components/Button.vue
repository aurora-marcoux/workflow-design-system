<script setup lang="ts">
import { computed } from 'vue'
import '@mdi/font/css/materialdesignicons.css'

export type ButtonVariant = 'primary' | 'secondary'
export type ButtonSize = 'small' | 'medium' | 'large'
export type ButtonIcon = 'none' | 'leading' | 'trailing'
export type ButtonState = 'active' | 'hover' | 'focus' | 'disabled'

const props = withDefaults(
  defineProps<{
    label?: string
    variant?: ButtonVariant
    size?: ButtonSize
    /** Where the icon sits. None hides it. */
    icon?: ButtonIcon
    /**
     * Material Design Icons name, without the mdi- prefix.
     * Any name from https://pictogrammers.com/library/mdi/ works.
     */
    iconName?: string
    state?: ButtonState
  }>(),
  {
    label: 'Button Label',
    variant: 'primary',
    size: 'large',
    icon: 'leading',
    iconName: 'information-outline',
    state: 'active',
  },
)

const iconClass = computed(() => {
  const name = props.iconName
    .trim()
    .toLowerCase()
    .replace(/^mdi-/, '')
    .replace(/[^a-z0-9-]/g, '')
  return name ? `mdi mdi-${name}` : ''
})
</script>

<template>
  <button
    class="wf-button"
    :data-variant="variant"
    :data-size="size"
    :data-state="state"
    :disabled="state === 'disabled'"
    type="button"
  >
    <span
      v-if="icon === 'leading' && iconClass"
      class="wf-button__icon"
      :class="iconClass"
      aria-hidden="true"
    />
    <span class="wf-button__label"><slot>{{ label }}</slot></span>
    <span
      v-if="icon === 'trailing' && iconClass"
      class="wf-button__icon"
      :class="iconClass"
      aria-hidden="true"
    />
  </button>
</template>

<style scoped>
.wf-button {
  align-items: center;
  background: var(--color-primary-500);
  border: 1px solid var(--color-primary-600);
  border-radius: var(--radius-pill);
  box-sizing: border-box;
  color: var(--color-neutral-white);
  cursor: pointer;
  display: inline-flex;
  font-family: var(--font-family-button);
  font-weight: var(--font-weight-bold);
  gap: var(--space-4);
  justify-content: center;
  letter-spacing: var(--letter-spacing-body);
  padding: 0 var(--space-16);
}

.wf-button:disabled {
  cursor: not-allowed;
}

.wf-button[data-size='large'] {
  font-size: var(--font-size-button-lg);
  height: 44px;
  line-height: var(--line-height-button-lg);
}
.wf-button[data-size='large'] .wf-button__icon {
  font-size: 28px;
  height: 28px;
  width: 28px;
}
.wf-button[data-size='medium'] {
  font-size: var(--font-size-button-md);
  height: 40px;
  line-height: var(--line-height-button-md);
}
.wf-button[data-size='medium'] .wf-button__icon {
  font-size: 24px;
  height: 24px;
  width: 24px;
}
.wf-button[data-size='small'] {
  font-size: var(--font-size-button-sm);
  height: 36px;
  line-height: var(--line-height-button-sm);
}
.wf-button[data-size='small'] .wf-button__icon {
  font-size: 16px;
  height: 16px;
  width: 16px;
}

.wf-button[data-variant='primary'][data-state='hover'],
.wf-button[data-variant='primary'][data-state='active']:hover:not(:disabled) {
  background: var(--color-primary-600);
  border-color: var(--color-primary-600);
}

.wf-button[data-variant='primary'][data-state='disabled'],
.wf-button[data-variant='primary']:disabled {
  background: var(--color-neutral-500);
  border-color: var(--color-neutral-500);
  color: var(--color-neutral-white);
}

.wf-button[data-variant='secondary'] {
  background: var(--color-neutral-white);
  border-color: var(--color-border-action);
  color: var(--color-primary-500);
}

.wf-button[data-variant='secondary'][data-state='hover'],
.wf-button[data-variant='secondary'][data-state='active']:hover:not(:disabled) {
  background: var(--color-primary-100);
  border-color: var(--color-primary-700);
  color: var(--color-primary-500);
}

.wf-button[data-variant='secondary'][data-state='disabled'],
.wf-button[data-variant='secondary']:disabled {
  background: var(--color-neutral-300);
  border-color: var(--color-text-disabled);
  color: var(--color-text-disabled);
}

.wf-button:focus-visible:not(:disabled),
.wf-button[data-state='focus'] {
  border-width: 4px;
  border-color: var(--color-info-500);
  outline: none;
}

.wf-button__icon {
  align-items: center;
  display: inline-flex;
  flex: none;
  justify-content: center;
  line-height: 1;
}
</style>
