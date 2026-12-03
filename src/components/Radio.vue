<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, useId, watch } from 'vue'
import ring from '../assets/icons/radio.svg'
import ringDisabled from '../assets/icons/radio-disabled.svg'
import ringMobile from '../assets/icons/radio-mobile.svg'
import ringMobileDisabled from '../assets/icons/radio-mobile-disabled.svg'

export type RadioVariant = 'default' | 'mobile'
export type RadioState = 'default' | 'disabled' | 'focused'

const props = withDefaults(
  defineProps<{
    /** Default is the 20px circle. Mobile is a 48px target around a 28px circle. */
    variant?: RadioVariant
    /** Whether this radio is selected. */
    selected?: boolean
    /**
     * Default is the resting circle. Disabled uses the lighter ring and blocks changes.
     * Focused pins the focus ring so it can be reviewed without the keyboard.
     */
    state?: RadioState
    /** Shows the label beside the circle. */
    showLabel?: boolean
    /** The label. It stays the accessible name when the label is hidden. */
    label?: string
    /** Groups radios that share a name. A radio button group sets this. */
    name?: string
  }>(),
  {
    variant: 'default',
    selected: false,
    state: 'default',
    showLabel: true,
    label: 'Text',
    name: undefined,
  },
)

const emit = defineEmits<{
  'update:selected': [value: boolean]
  change: [value: boolean]
}>()

const root = ref<HTMLElement | null>(null)
const fallbackName = useId()
const chosen = ref(props.selected)

watch(
  () => props.selected,
  (value) => {
    chosen.value = value
  },
)

function ringSrc() {
  if (props.state === 'disabled') {
    return props.variant === 'mobile' ? ringMobileDisabled : ringDisabled
  }
  return props.variant === 'mobile' ? ringMobile : ring
}

function onChange(event: Event) {
  const next = (event.target as HTMLInputElement).checked
  chosen.value = next
  emit('update:selected', next)
  emit('change', next)
}

function restore() {
  chosen.value = props.selected
}

onMounted(() => root.value?.addEventListener('wf-restore', restore))
onBeforeUnmount(() => root.value?.removeEventListener('wf-restore', restore))
</script>

<template>
  <label
    ref="root"
    class="wf-radio"
    :data-variant="variant"
    :data-state="state"
    :data-selected="chosen ? 'true' : 'false'"
  >
    <span class="wf-radio__control">
      <input
        class="wf-radio__input"
        type="radio"
        :name="name || fallbackName"
        :checked="chosen"
        :disabled="state === 'disabled'"
        :aria-label="showLabel ? undefined : label"
        @change="onChange"
      />
      <span class="wf-radio__disc" aria-hidden="true">
        <span v-if="chosen" class="wf-radio__dot" />
        <img v-else class="wf-radio__mark" :src="ringSrc()" alt="" />
      </span>
    </span>
    <span v-if="showLabel" class="wf-radio__label">{{ label }}</span>
  </label>
</template>

<style scoped>
.wf-radio {
  align-items: center;
  color: var(--color-text-body-primary);
  cursor: pointer;
  display: inline-flex;
  gap: var(--space-8);
  max-width: 100%;
}

.wf-radio[data-variant='mobile'] {
  gap: 0;
}

.wf-radio[data-state='disabled'] {
  color: var(--color-text-disabled);
  cursor: not-allowed;
}

.wf-radio__control {
  align-items: center;
  display: inline-flex;
  flex: none;
  justify-content: center;
  position: relative;
}

.wf-radio[data-variant='mobile'] .wf-radio__control {
  height: 48px;
  width: 48px;
}

.wf-radio__input {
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

.wf-radio__input:focus {
  outline: none;
}

.wf-radio__disc {
  align-items: center;
  border-radius: var(--radius-pill);
  box-sizing: border-box;
  display: flex;
  flex: none;
  height: 20px;
  justify-content: center;
  width: 20px;
}

.wf-radio[data-variant='mobile'] .wf-radio__disc {
  height: 28px;
  width: 28px;
}

.wf-radio[data-selected='true'] {
  --wf-radio-mark: var(--color-primary-500);
}

.wf-radio[data-selected='true'][data-state='disabled'] {
  --wf-radio-mark: var(--color-primary-300);
}

.wf-radio[data-selected='true'] .wf-radio__disc {
  background: var(--color-surface-primary);
  border: 1px solid var(--wf-radio-mark);
}

.wf-radio__dot {
  background: var(--wf-radio-mark);
  border-radius: var(--radius-pill);
  flex: none;
  height: 12px;
  width: 12px;
}

.wf-radio[data-variant='mobile'] .wf-radio__dot {
  height: 20px;
  width: 20px;
}

.wf-radio__input:focus-visible + .wf-radio__disc,
.wf-radio[data-state='focused'] .wf-radio__disc {
  outline: 2px solid var(--color-border-focus);
  outline-offset: 2px;
}

.wf-radio__mark {
  display: block;
  flex: none;
}

.wf-radio__label {
  font-family: var(--font-family-body);
  font-size: var(--font-size-body-lg);
  font-weight: var(--font-weight-regular);
  letter-spacing: var(--letter-spacing-body);
  line-height: var(--line-height-body-lg);
  min-width: 0;
}
</style>
