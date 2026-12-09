<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, useId, watch } from 'vue'
import closeIcon from '../assets/icons/close.svg'

export type DrawerVariant = 'mobile' | 'desktop'

const props = withDefaults(
  defineProps<{
    /** Mobile rises from the bottom. Desktop enters from the right. */
    variant?: DrawerVariant
    /** Shows the drawer. */
    open?: boolean
    /** The heading in the drawer. */
    title?: string
    /**
     * What fills the drawer. Replace me is the empty slot.
     * Paste HTML or plain text to replace it.
     */
    content?: string | null
  }>(),
  {
    variant: 'mobile',
    open: true,
    title: 'Drawer Title',
    content: 'Replace me',
  },
)

const emit = defineEmits<{
  'update:open': [value: boolean]
  close: []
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

const placeholder = computed(() => {
  const value = props.content?.trim()
  return !value || value === 'Replace me'
})

const html = computed(() => {
  const value = props.content?.trim() ?? ''
  return value.startsWith('<') ? value : ''
})

function close() {
  if (!shown.value) return
  shown.value = false
  emit('update:open', false)
  emit('close')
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
  <div ref="root" class="wf-drawer-root" :data-open="shown ? 'true' : 'false'">
    <div class="wf-drawer__backdrop" @click="close" />
    <div
      class="wf-drawer"
      role="dialog"
      aria-modal="true"
      :aria-labelledby="titleId"
      :aria-hidden="shown ? undefined : 'true'"
      :data-variant="variant"
      :data-open="shown ? 'true' : 'false'"
    >
      <header class="wf-drawer__header">
        <div v-if="variant === 'mobile'" class="wf-drawer__handle" aria-hidden="true">
          <span class="wf-drawer__grabber" />
        </div>
        <div class="wf-drawer__heading">
          <span v-if="variant === 'mobile'" class="wf-drawer__balance" aria-hidden="true" />
          <h2 :id="titleId" class="wf-drawer__title wf-h5">{{ title }}</h2>
          <button class="wf-drawer__close" type="button" aria-label="Close" @click="close">
            <img :src="closeIcon" alt="" />
          </button>
        </div>
      </header>
      <div class="wf-drawer__body">
        <slot>
          <div v-if="placeholder" class="wf-drawer__placeholder">Replace me</div>
          <div v-else-if="html" class="wf-drawer__content" v-html="html" />
          <p v-else class="wf-drawer__text">{{ content }}</p>
        </slot>
      </div>
    </div>
  </div>
</template>

<style scoped>
.wf-drawer-root {
  inset: 0;
  pointer-events: none;
  position: fixed;
  z-index: 30;
}

.wf-drawer-root[data-open='false'] {
  visibility: hidden;
}

.wf-drawer__backdrop {
  background: transparent;
  inset: 0;
  pointer-events: auto;
  position: absolute;
}

.wf-drawer {
  background: var(--color-surface-primary);
  box-shadow: 0 -2px 6px rgb(0 0 0 / 16%);
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: var(--space-24);
  max-width: 100%;
  pointer-events: auto;
  position: absolute;
  transition: transform 240ms ease;
  width: 480px;
}

.wf-drawer[data-variant='mobile'] {
  border-radius: var(--radius-xl) var(--radius-xl) 0 0;
  bottom: 0;
  left: 50%;
  padding: 0 var(--space-24) var(--space-24);
  top: 0;
  transform: translateX(-50%);
}

.wf-drawer[data-variant='mobile'][data-open='false'] {
  transform: translate(-50%, 100%);
}

.wf-drawer[data-variant='desktop'] {
  bottom: 0;
  padding: var(--space-24);
  right: 0;
  top: 0;
  transform: translateX(0);
}

.wf-drawer[data-variant='desktop'][data-open='false'] {
  transform: translateX(100%);
}

@media (prefers-reduced-motion: reduce) {
  .wf-drawer {
    transition: none;
  }
}

.wf-drawer__header {
  display: flex;
  flex-direction: column;
  gap: var(--space-8);
  width: 100%;
}

.wf-drawer__handle {
  display: flex;
  justify-content: center;
  padding: 6px 0;
}

.wf-drawer__grabber {
  background: var(--color-neutral-500);
  border-radius: var(--radius-pill);
  height: 4px;
  width: 64px;
}

.wf-drawer__heading {
  align-items: center;
  display: flex;
  gap: var(--space-8);
  width: 100%;
}

.wf-drawer__balance {
  flex: none;
  height: 24px;
  width: 24px;
}

.wf-drawer__title {
  flex: 1 1 auto;
  margin: 0;
  min-width: 0;
}

.wf-drawer[data-variant='mobile'] .wf-drawer__title {
  text-align: center;
}

.wf-drawer__close {
  background: transparent;
  border: 0;
  cursor: pointer;
  flex: none;
  padding: 0;
}

.wf-drawer__close:focus {
  outline: none;
}

.wf-drawer__close:focus-visible {
  outline: 2px solid var(--color-border-focus);
  outline-offset: 2px;
}

.wf-drawer__close img {
  display: block;
}

.wf-drawer__body {
  flex: 1 1 auto;
  max-width: 100%;
  min-height: 0;
  overflow: auto;
  width: 432px;
}

.wf-drawer__placeholder {
  align-items: center;
  background: #ffd4fa;
  border: 2px dashed #871792;
  border-radius: 4px;
  box-sizing: border-box;
  color: #871792;
  display: flex;
  font-family: var(--font-family-heading);
  font-size: var(--font-size-heading-h5);
  font-weight: var(--font-weight-semibold);
  justify-content: center;
  letter-spacing: var(--letter-spacing-heading);
  line-height: var(--line-height-heading-h5);
  padding: 10px;
  text-align: center;
  width: 100%;
}

.wf-drawer[data-variant='mobile'] .wf-drawer__placeholder {
  height: 527px;
}

.wf-drawer[data-variant='desktop'] .wf-drawer__placeholder {
  height: 545px;
}

.wf-drawer__text {
  color: var(--color-text-body-primary);
  font-family: var(--font-family-body);
  font-size: var(--font-size-body-lg);
  letter-spacing: var(--letter-spacing-body);
  line-height: var(--line-height-body-lg);
  margin: 0;
}
</style>
