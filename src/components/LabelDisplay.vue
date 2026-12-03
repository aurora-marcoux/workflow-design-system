<script setup lang="ts">
import Label from './Label.vue'

withDefaults(
  defineProps<{
    /** Text of the label. */
    label?: string
    /** Draws the required asterisk. */
    required?: boolean
    /** Shows the support line under the label. */
    support?: boolean
    /** Copy for the support line. Shown when support is on. */
    supportLabel?: string
    /** The plain text under the label. */
    value?: string
  }>(),
  {
    label: 'Label display',
    required: true,
    support: false,
    supportLabel: 'Support text here',
    value: 'Value',
  },
)
</script>

<template>
  <div class="wf-label-display">
    <Label :label="label" :required="required" :support="support" :support-label="supportLabel" />
    <p class="wf-label-display__value">{{ value }}</p>
  </div>
</template>

<style scoped>
.wf-label-display {
  align-items: flex-start;
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  max-width: 100%;
  width: fit-content;
}

.wf-label-display__value {
  color: var(--color-text-body-primary);
  font-family: var(--font-family-body);
  font-size: var(--font-size-body-lg);
  font-weight: var(--font-weight-regular);
  letter-spacing: var(--letter-spacing-body);
  line-height: var(--line-height-body-lg);
  margin: 0;
}
</style>
