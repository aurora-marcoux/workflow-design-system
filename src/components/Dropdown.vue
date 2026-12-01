<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, useId, watch } from 'vue'
import '@mdi/font/css/materialdesignicons.css'
import LabelDisplay from './LabelDisplay.vue'

export type DropdownState = 'default' | 'opened' | 'disabled'

const props = withDefaults(
  defineProps<{
    /** Chrome for the field. opened pins the menu open. */
    state?: DropdownState
    /** The selected option. Empty shows Select... */
    value?: string
    /** Options in the menu. */
    options?: string[]
    /** Shows the label above the field. */
    showLabel?: boolean
    label?: string
    required?: boolean
    /** Shows the support line under the label. */
    support?: boolean
    /** Copy for the support line. Shown when support is on. */
    supportLabel?: string
  }>(),
  {
    state: 'default',
    value: '',
    options: () => ['Value 1', 'Value 2', 'Value 3', 'Value 4', 'Value 5'],
    showLabel: true,
    label: 'Label display',
    required: true,
    support: false,
    supportLabel: 'Support text here',
  },
)

const emit = defineEmits<{
  'update:value': [value: string]
  select: [value: string]
}>()

const root = ref<HTMLElement | null>(null)
const labelId = useId()
const buttonId = useId()
const valueId = useId()
const listId = useId()
const text = ref(props.value)
const open = ref(false)

watch(
  () => props.value,
  (value) => {
    if (value !== text.value) text.value = value
  },
)

watch(
  () => props.state,
  (state) => {
    if (state !== 'default') open.value = false
  },
)

const disabled = computed(() => props.state === 'disabled')
const pinned = computed(() => props.state === 'opened')
const menuOpen = computed(() => !disabled.value && (pinned.value || open.value))
const appearance = computed(() => (menuOpen.value ? 'opened' : disabled.value ? 'disabled' : 'default'))
const shown = computed(() => text.value || 'Select...')
const labelledBy = computed(() => (props.showLabel ? `${labelId} ${valueId}` : undefined))
const accessibleName = computed(() => (props.showLabel ? undefined : `${props.label}, ${shown.value}`))

function close() {
  if (!pinned.value) open.value = false
}

function toggle() {
  if (disabled.value || pinned.value) return
  open.value = !open.value
}

function choose(option: string) {
  text.value = option
  emit('update:value', option)
  emit('select', option)
  close()
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') close()
}

function restore() {
  // The story dispatches this after its interaction check so the canvas
  // returns to the starting value.
  text.value = props.value
  open.value = false
}

function onDocumentPointerDown(event: PointerEvent) {
  const target = event.target
  if (!(target instanceof Node) || !root.value?.contains(target)) close()
}

onMounted(() => {
  document.addEventListener('pointerdown', onDocumentPointerDown)
  root.value?.addEventListener('wf-restore', restore)
})
onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', onDocumentPointerDown)
  root.value?.removeEventListener('wf-restore', restore)
})
</script>

<template>
  <div ref="root" class="wf-dropdown">
    <LabelDisplay
      v-if="showLabel"
      :id="labelId"
      :for-id="buttonId"
      :label="label"
      :required="required"
      :support="support"
      :support-label="supportLabel"
    />
    <div class="wf-dropdown__box">
      <button
        :id="buttonId"
        class="wf-dropdown__control"
        type="button"
        :data-state="appearance"
        :disabled="disabled"
        aria-haspopup="listbox"
        :aria-expanded="menuOpen ? 'true' : 'false'"
        :aria-controls="menuOpen ? listId : undefined"
        :aria-labelledby="labelledBy"
        :aria-label="accessibleName"
        @click="toggle"
        @keydown="onKeydown"
      >
        <span :id="valueId" class="wf-dropdown__value" :data-empty="text ? undefined : 'true'">{{
          shown
        }}</span>
        <span
          class="wf-dropdown__chevron mdi"
          :class="menuOpen ? 'mdi-chevron-up' : 'mdi-chevron-down'"
          aria-hidden="true"
        />
      </button>
      <ul
        v-if="menuOpen"
        :id="listId"
        class="wf-dropdown__menu"
        role="listbox"
        :aria-label="label"
      >
        <li v-for="option in options" :key="option" role="presentation">
          <button
            class="wf-dropdown__option"
            type="button"
            role="option"
            :aria-selected="option === text ? 'true' : 'false'"
            @mousedown.prevent
            @click="choose(option)"
          >
            {{ option }}
          </button>
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.wf-dropdown {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  max-width: 100%;
  width: 432px;
}

.wf-dropdown__box {
  position: relative;
}

.wf-dropdown__control {
  align-items: center;
  background: var(--color-surface-primary);
  border: 1px solid var(--color-border-primary);
  border-radius: var(--radius-sm);
  box-sizing: border-box;
  color: var(--color-text-body-primary);
  cursor: pointer;
  display: flex;
  font: inherit;
  gap: 10px;
  height: 48px;
  padding: 0 12px;
  text-align: left;
  width: 100%;
}

.wf-dropdown__control:focus {
  outline: none;
}

.wf-dropdown__control:focus-visible:not(:disabled),
.wf-dropdown__control[data-state='opened'] {
  border: 2px solid var(--color-border-focus);
}

.wf-dropdown__control:disabled {
  background: var(--color-surface-disabled);
  color: var(--color-text-disabled);
  cursor: not-allowed;
}

.wf-dropdown__value {
  flex: 1 1 auto;
  font-size: var(--font-size-body-lg);
  letter-spacing: var(--letter-spacing-body);
  line-height: var(--line-height-body-lg);
  min-width: 0;
}

.wf-dropdown__value[data-empty='true'],
.wf-dropdown__control:disabled .wf-dropdown__value {
  color: var(--color-text-disabled);
}

.wf-dropdown__chevron {
  flex: 0 0 auto;
  font-size: 20px;
  height: 20px;
  line-height: 20px;
  width: 20px;
}

.wf-dropdown__menu {
  background: var(--color-surface-primary);
  border-radius: var(--radius-sm);
  box-shadow: 0 2px 4px rgb(0 0 0 / 25%);
  box-sizing: border-box;
  left: 0;
  list-style: none;
  margin: 0;
  padding: 0;
  position: absolute;
  top: 100%;
  width: 100%;
  z-index: 1;
}

.wf-dropdown__option {
  appearance: none;
  background: transparent;
  border: 0;
  box-sizing: border-box;
  color: var(--color-text-body-primary);
  cursor: pointer;
  display: block;
  font-family: var(--font-family-body);
  font-size: var(--font-size-body-lg);
  font-weight: var(--font-weight-regular);
  letter-spacing: var(--letter-spacing-body);
  line-height: var(--line-height-body-lg);
  padding: var(--space-8) var(--space-12);
  text-align: left;
  width: 100%;
}

.wf-dropdown__option:hover,
.wf-dropdown__option:focus-visible {
  background: var(--color-primary-100);
  outline: none;
}

.wf-dropdown__option[aria-selected='true'] {
  font-weight: var(--font-weight-bold);
}
</style>
