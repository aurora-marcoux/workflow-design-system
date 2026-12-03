<script setup lang="ts">
import { computed } from 'vue'
import '@mdi/font/css/materialdesignicons.css'

export type ToastVariant = 'success' | 'error' | 'info'

const props = withDefaults(
  defineProps<{
    /** success, error, or info. */
    variant?: ToastVariant
    /** Message in the toast. Each variant has its own default. */
    message?: string
  }>(),
  {
    variant: 'success',
    message: '',
  },
)

const defaults: Record<ToastVariant, string> = {
  success: 'Success Message',
  error: 'Error Message',
  info: 'Info Message',
}

const icons: Record<ToastVariant, string> = {
  success: 'mdi-check-circle-outline',
  error: 'mdi-alert-circle-outline',
  info: 'mdi-information-outline',
}

const text = computed(() => props.message || defaults[props.variant])
const icon = computed(() => icons[props.variant])
</script>

<template>
  <div class="wf-toast" :data-variant="variant" :role="variant === 'error' ? 'alert' : 'status'">
    <span class="wf-toast__icon mdi" :class="icon" aria-hidden="true" />
    <p class="wf-toast__message">{{ text }}</p>
  </div>
</template>

<style scoped>
.wf-toast {
  align-items: center;
  background: var(--color-surface-primary);
  border: 1px solid var(--color-border-success);
  border-radius: var(--radius-md);
  box-shadow: 0 2px 4px rgb(0 0 0 / 0.16);
  box-sizing: border-box;
  display: inline-flex;
  gap: var(--space-8);
  max-width: 100%;
  padding: var(--space-16) var(--space-8);
}

.wf-toast[data-variant='error'] {
  border-color: var(--color-border-error);
}

.wf-toast[data-variant='info'] {
  border-color: var(--color-border-info);
}

.wf-toast__icon {
  flex: none;
  font-size: 24px;
  height: 24px;
  line-height: 1;
  width: 24px;
}

.wf-toast[data-variant='success'] .wf-toast__icon {
  color: var(--color-icons-success);
}

.wf-toast[data-variant='error'] .wf-toast__icon {
  color: var(--color-icons-error);
}

.wf-toast[data-variant='info'] .wf-toast__icon {
  color: var(--color-icons-information);
}

.wf-toast__message {
  color: var(--color-text-body-primary);
  font-family: var(--font-family-body);
  font-size: var(--font-size-body-lg);
  font-weight: var(--font-weight-bold);
  letter-spacing: var(--letter-spacing-body);
  line-height: var(--line-height-body-lg);
  margin: 0;
}
</style>
