<script setup lang="ts">
import { ref, watch } from 'vue'

const props = withDefaults(
  defineProps<{
    /** Shows the image slot above the label. */
    image?: boolean
    /** Draws the selected border and label color. */
    selected?: boolean
    /** Blocks the button. */
    disabled?: boolean
    /** Pins the selected hover border. */
    hovered?: boolean
    /** Shows the line under the label. */
    supportingText?: boolean
    /** The button label. */
    label?: string
    /** Copy under the label. Shown when supporting text is on. */
    supportingLabel?: string
  }>(),
  {
    image: false,
    selected: false,
    disabled: false,
    hovered: false,
    supportingText: true,
    label: 'Section Button Label',
    supportingLabel: 'Supporting text',
  },
)

const emit = defineEmits<{
  'update:selected': [value: boolean]
}>()

const chosen = ref(props.selected)

watch(
  () => props.selected,
  (value) => {
    chosen.value = value
  },
)

function toggle() {
  if (props.disabled) return
  chosen.value = !chosen.value
  emit('update:selected', chosen.value)
}
</script>

<template>
  <button
    class="wf-section"
    type="button"
    :disabled="disabled"
    :data-image="image ? 'true' : 'false'"
    :data-selected="chosen ? 'true' : 'false'"
    :data-disabled="disabled ? 'true' : 'false'"
    :data-hovered="hovered ? 'true' : 'false'"
    :aria-pressed="chosen ? 'true' : 'false'"
    @click="toggle"
  >
    <span v-if="image" class="wf-section__media">
      <slot />
    </span>
    <span class="wf-section__copy">
      <span class="wf-section__label">{{ label }}</span>
      <span v-if="supportingText" class="wf-section__support">{{ supportingLabel }}</span>
    </span>
  </button>
</template>

<style scoped>
.wf-section {
  align-items: center;
  background: var(--color-surface-primary);
  border: 0;
  border-radius: var(--radius-md);
  box-shadow: inset 0 0 0 1px var(--color-neutral-200);
  box-sizing: border-box;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: var(--space-8);
  justify-content: center;
  max-width: 100%;
  padding: var(--space-16);
  width: 208px;
}

.wf-section[data-image='true'] {
  gap: var(--space-16);
}

.wf-section[data-selected='true'][data-disabled='false'] {
  box-shadow: inset 0 0 0 2px var(--color-border-action);
}

.wf-section[data-selected='true'][data-disabled='false'][data-hovered='true'],
.wf-section[data-selected='true'][data-disabled='false']:hover {
  box-shadow: inset 0 0 0 2px var(--color-border-focus);
}

.wf-section[data-disabled='true'] {
  background: var(--color-neutral-100);
  box-shadow: inset 0 0 0 1px var(--color-border-disabled);
  cursor: not-allowed;
}

.wf-section:focus {
  outline: none;
}

.wf-section:focus-visible {
  outline: 2px solid var(--color-border-focus);
  outline-offset: 2px;
}

.wf-section__media {
  align-items: center;
  display: flex;
  height: 80px;
  justify-content: center;
  overflow: hidden;
  width: 100%;
}

.wf-section__media > :slotted(img) {
  max-height: 100%;
  max-width: 100%;
}

.wf-section__copy {
  align-items: center;
  display: flex;
  flex-direction: column;
  gap: var(--space-8);
  width: 100%;
}

.wf-section__label {
  color: var(--color-text-body-primary);
  font-family: var(--font-family-button);
  font-size: var(--font-size-button-lg);
  font-weight: var(--font-weight-bold);
  letter-spacing: var(--letter-spacing-body);
  line-height: var(--line-height-button-lg);
  text-align: center;
  width: 100%;
}

.wf-section[data-selected='true'][data-disabled='false'] .wf-section__label {
  color: var(--color-text-action);
}

.wf-section[data-disabled='true'] .wf-section__label {
  color: var(--color-text-disabled);
}

.wf-section__support {
  color: var(--color-text-headings);
  font-family: var(--font-family-body);
  font-size: var(--font-size-body-md);
  font-weight: var(--font-weight-regular);
  letter-spacing: var(--letter-spacing-body);
  line-height: var(--line-height-body-md);
  text-align: center;
}
</style>
