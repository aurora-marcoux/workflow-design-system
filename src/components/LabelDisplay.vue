<script setup lang="ts">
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
    /** Id of the control this label points at. */
    forId?: string
    /** Id of the label element, when another control needs to name itself from it. */
    id?: string
  }>(),
  {
    label: 'Label display',
    required: false,
    support: false,
    supportLabel: 'Support text here',
    forId: undefined,
    id: undefined,
  },
)
</script>

<template>
  <label :id="id" class="wf-label" :for="forId">
    <span class="wf-label__line">
      <span class="wf-label__text">{{ label }}</span>
      <span v-if="required" class="wf-label__mark" aria-hidden="true">*</span>
    </span>
    <span v-if="support && supportLabel" class="wf-label__support">{{ supportLabel }}</span>
  </label>
</template>

<style scoped>
.wf-label {
  align-items: flex-start;
  color: var(--color-text-body-primary);
  display: flex;
  flex-direction: column;
  font-family: var(--font-family-body);
  font-size: var(--font-size-body-md);
  gap: var(--space-4);
  letter-spacing: var(--letter-spacing-body);
  line-height: var(--line-height-body-md);
  width: fit-content;
}

.wf-label__line {
  align-items: center;
  display: flex;
}

.wf-label__text,
.wf-label__mark {
  font-weight: var(--font-weight-bold);
}

.wf-label__mark {
  color: var(--color-error-900);
}

.wf-label__support {
  color: var(--color-text-body-secondary);
  font-weight: var(--font-weight-regular);
}
</style>
