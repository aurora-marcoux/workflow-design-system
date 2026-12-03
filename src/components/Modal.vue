<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, useId, watch } from 'vue'
import closeIcon from '../assets/icons/close.svg'
import Button from './Button.vue'

const props = withDefaults(
  defineProps<{
    /** Shows the modal. */
    open?: boolean
    /** The heading in the modal. */
    title?: string
    /** The sentence under the title. */
    description?: string
    /** Label for the secondary button. */
    secondaryLabel?: string
    /** Label for the primary button. */
    primaryLabel?: string
  }>(),
  {
    open: true,
    title: 'Modal Title',
    description: 'Description of modal...',
    secondaryLabel: 'Button Label',
    primaryLabel: 'Button Label',
  },
)

const emit = defineEmits<{
  'update:open': [value: boolean]
  close: []
  cancel: []
  confirm: []
}>()

const titleId = useId()
const shown = ref(props.open)
const root = ref<HTMLElement | null>(null)

watch(
  () => props.open,
  (value) => {
    shown.value = value
  },
)

function close() {
  if (!shown.value) return
  shown.value = false
  emit('update:open', false)
  emit('close')
}

function cancel() {
  emit('cancel')
  close()
}

function confirm() {
  emit('confirm')
  close()
}

function restore() {
  shown.value = props.open
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') close()
}

onMounted(() => {
  document.addEventListener('keydown', onKeydown)
  root.value?.addEventListener('wf-restore', restore)
})

onBeforeUnmount(() => {
  document.removeEventListener('keydown', onKeydown)
  root.value?.removeEventListener('wf-restore', restore)
})
</script>

<template>
  <div class="wf-modal-frame">
  <div ref="root" class="wf-modal-root" :data-open="shown ? 'true' : 'false'">
    <div class="wf-modal__backdrop" @click="close" />
    <div
      class="wf-modal"
      role="dialog"
      aria-modal="true"
      :aria-labelledby="titleId"
      :aria-hidden="shown ? undefined : 'true'"
    >
      <div class="wf-modal__copy">
        <div class="wf-modal__heading">
          <h2 :id="titleId" class="wf-modal__title wf-h5">{{ title }}</h2>
          <button class="wf-modal__close" type="button" aria-label="Close" @click="close">
            <img :src="closeIcon" alt="" />
          </button>
        </div>
        <div class="wf-modal__body">
          <slot>
            <p class="wf-modal__description">{{ description }}</p>
          </slot>
        </div>
      </div>
      <div class="wf-modal__actions">
        <Button variant="secondary" size="large" icon="none" :label="secondaryLabel" @click="cancel" />
        <Button size="large" icon="none" :label="primaryLabel" @click="confirm" />
      </div>
    </div>
  </div>
  </div>
</template>

<style>
/* In docs the modal stays in the page flow, so the preview hugs it.
   The canvas already adds 24px around that box. These selectors outrank
   the scoped position and height rules. */
.docs-story .wf-modal-frame.wf-modal-frame {
  height: auto;
}

.docs-story .wf-modal-root.wf-modal-root {
  height: auto;
  inset: auto;
  padding: 0;
  position: relative;
}
</style>

<style scoped>
.wf-modal-frame {
  height: 100%;
  position: relative;
}

.wf-modal-root {
  align-items: center;
  display: flex;
  inset: 0;
  justify-content: center;
  padding: var(--space-24);
  pointer-events: none;
  position: fixed;
  z-index: 40;
}

.wf-modal-root[data-open='false'] {
  visibility: hidden;
}

.wf-modal__backdrop {
  background: transparent;
  inset: 0;
  pointer-events: auto;
  position: absolute;
}

.wf-modal {
  background: var(--color-surface-primary);
  border-radius: var(--radius-md);
  box-shadow: 0 2px 6px rgb(0 0 0 / 25%);
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: var(--space-40);
  max-width: 100%;
  padding: var(--space-24);
  pointer-events: auto;
  position: relative;
  width: 620px;
}

.wf-modal__copy {
  display: flex;
  flex-direction: column;
  gap: var(--space-20);
  width: 100%;
}

.wf-modal__heading {
  align-items: flex-start;
  display: flex;
  gap: var(--space-20);
  width: 100%;
}

.wf-modal__title {
  flex: 1 1 auto;
  margin: 0;
  min-width: 0;
}

.wf-modal__close {
  background: transparent;
  border: 0;
  cursor: pointer;
  flex: none;
  padding: 0;
}

.wf-modal__close:focus {
  outline: none;
}

.wf-modal__close:focus-visible {
  outline: 2px solid var(--color-border-focus);
  outline-offset: 2px;
}

.wf-modal__close img {
  display: block;
}

.wf-modal__description {
  color: var(--color-neutral-black);
  font-family: var(--font-family-body);
  font-size: var(--font-size-body-md);
  font-weight: var(--font-weight-regular);
  letter-spacing: var(--letter-spacing-body);
  line-height: var(--line-height-body-md);
  margin: 0;
}

.wf-modal__actions {
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-24);
  justify-content: flex-end;
  width: 100%;
}
</style>
