<script setup lang="ts">
import { computed, ref, useId } from 'vue'
import chevron from '../assets/icons/chevron-right.svg'

const props = withDefaults(
  defineProps<{
    /** The heading on the card. */
    title?: string
    /** Shows the title row. */
    showTitle?: boolean
    /**
     * What fills the card. Replace me is the empty slot.
     * Paste HTML, plain text, or a JSON object to replace it.
     */
    content?: string | Record<string, unknown> | unknown[] | null
  }>(),
  {
    title: 'My system',
    showTitle: true,
    content: 'Replace me',
  },
)

type ContentView =
  | { kind: 'placeholder' }
  | { kind: 'html'; html: string }
  | { kind: 'text'; text: string }
  | { kind: 'object'; value: Record<string, unknown> | unknown[] }

const open = ref(true)
const bodyId = useId()
const view = computed(() => readContent(props.content))

function toggle() {
  open.value = !open.value
}
const objectHtml = computed(() => htmlFromObject(view.value))
const objectRows = computed(() => rowsFromObject(view.value, objectHtml.value))

function readContent(content: unknown): ContentView {
  if (content == null) return { kind: 'placeholder' }
  if (typeof content === 'string') {
    const trimmed = content.trim()
    if (!trimmed || trimmed === 'Replace me') return { kind: 'placeholder' }
    if (trimmed.startsWith('<')) return { kind: 'html', html: trimmed }
    if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
      try {
        const parsed = JSON.parse(trimmed) as unknown
        if (parsed && typeof parsed === 'object') {
          return { kind: 'object', value: parsed as Record<string, unknown> | unknown[] }
        }
      } catch {
        return { kind: 'text', text: content }
      }
    }
    return { kind: 'text', text: content }
  }
  if (typeof content === 'object') {
    return { kind: 'object', value: content as Record<string, unknown> | unknown[] }
  }
  return { kind: 'text', text: String(content) }
}

function htmlFromObject(value: ContentView) {
  if (value.kind !== 'object' || Array.isArray(value.value)) return ''
  const html = value.value.html ?? value.value.code
  return typeof html === 'string' ? html : ''
}

function rowsFromObject(value: ContentView, html: string) {
  if (value.kind !== 'object' || html) return []
  if (Array.isArray(value.value)) {
    return value.value.map((item, index) => ({ key: String(index), value: formatValue(item) }))
  }
  return Object.entries(value.value).map(([key, item]) => ({ key, value: formatValue(item) }))
}

function formatValue(value: unknown) {
  if (typeof value === 'string') return value
  if (value == null) return ''
  return JSON.stringify(value)
}
</script>

<template>
  <section class="wf-card" :data-open="!showTitle || open ? 'true' : 'false'">
    <h2 v-if="showTitle" class="wf-card__title wf-h6">
      <button
        class="wf-card__toggle"
        type="button"
        :aria-expanded="open ? 'true' : 'false'"
        :aria-controls="bodyId"
        @click="toggle"
      >
        <span class="wf-card__label">{{ title }}</span>
        <span class="wf-card__chevron" :data-open="open ? 'true' : 'false'" aria-hidden="true">
          <img :src="chevron" alt="" />
        </span>
      </button>
    </h2>
    <div :id="bodyId" class="wf-card__body" :data-open="!showTitle || open ? 'true' : 'false'">
      <div class="wf-card__clip">
        <slot>
          <div v-if="view.kind === 'placeholder'" class="wf-card__placeholder">Replace me</div>
          <div v-else-if="view.kind === 'html'" class="wf-card__content" v-html="view.html" />
          <p v-else-if="view.kind === 'text'" class="wf-card__text">{{ view.text }}</p>
          <div v-else-if="objectHtml" class="wf-card__content" v-html="objectHtml" />
          <dl v-else class="wf-card__object">
            <div v-for="row in objectRows" :key="row.key" class="wf-card__row">
              <dt>{{ row.key }}</dt>
              <dd>{{ row.value }}</dd>
            </div>
          </dl>
        </slot>
      </div>
    </div>
  </section>
</template>

<style scoped>
.wf-card {
  background: var(--color-surface-primary);
  box-shadow: 0 2px 4px rgb(0 0 0 / 16%);
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: var(--space-8);
  max-width: 100%;
  padding: var(--space-16);
  width: fit-content;
}

.wf-card[data-open='false'] {
  gap: 0;
}

.wf-card__title {
  margin: 0;
  width: 100%;
}

.wf-card__toggle {
  align-items: center;
  background: transparent;
  border: 0;
  color: inherit;
  cursor: pointer;
  display: flex;
  font: inherit;
  gap: var(--space-16);
  padding: 0;
  text-align: left;
  width: 100%;
}

.wf-card__toggle:focus {
  outline: none;
}

.wf-card__toggle:focus-visible {
  outline: 2px solid var(--color-border-focus);
  outline-offset: 2px;
}

.wf-card__label {
  flex: 1 1 auto;
  min-width: 0;
}

.wf-card__chevron {
  flex: 0 0 auto;
  transform: rotate(90deg);
}

.wf-card__chevron[data-open='true'] {
  transform: rotate(-90deg);
}

.wf-card__chevron img {
  display: block;
}

.wf-card__body {
  display: grid;
  grid-template-rows: 1fr;
}

.wf-card__body[data-open='false'] {
  grid-template-rows: 0fr;
  visibility: hidden;
}

.wf-card__clip {
  min-height: 0;
  overflow: hidden;
}

.wf-card__placeholder {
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
  height: 298px;
  justify-content: center;
  letter-spacing: var(--letter-spacing-heading);
  line-height: var(--line-height-heading-h5);
  max-width: 100%;
  padding: 10px;
  text-align: center;
  width: 482px;
}

.wf-card__text,
.wf-card__object {
  color: var(--color-text-body-primary);
  font-family: var(--font-family-body);
  font-size: var(--font-size-body-lg);
  letter-spacing: var(--letter-spacing-body);
  line-height: var(--line-height-body-lg);
  margin: 0;
  max-width: 482px;
}

.wf-card__object {
  display: grid;
  gap: var(--space-8);
}

.wf-card__row {
  display: grid;
  gap: var(--space-4);
}

.wf-card__row dt {
  font-weight: var(--font-weight-bold);
}

.wf-card__row dd {
  margin: 0;
}
</style>
