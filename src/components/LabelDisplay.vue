<script setup lang="ts">
withDefaults(
  defineProps<{
    /** Visible label. Matches the Figma text style body/md/bold. */
    label?: string
    /** Draws the asterisk in error/900. The Figma property is Required?. */
    required?: boolean
    /** Shows the support line. The Figma property is support-text. */
    support?: boolean
    /** Copy for the support line. Shown when support is on. */
    supportLabel?: string
    /** Id of the control this label points at. */
    forId?: string
  }>(),
  {
    label: 'Label display',
    required: false,
    support: false,
    supportLabel: 'Subtext to',
    forId: undefined,
  },
)
</script>

<template>
  <label class="wf-label" :for="forId">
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
