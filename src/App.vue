<script setup lang="ts">
import { ref } from 'vue'
import Button from './components/Button.vue'
import TextField from './components/TextField.vue'
import { brands, defaultBrand, type BrandId } from './modes'

const brand = ref<BrandId>(defaultBrand)
const project = ref('')
const query = ref('')
</script>

<template>
  <div class="app" :data-brand="brand">
    <header class="app__header">
      <p class="wf-body-sm wf-body-secondary">Workflow Design System</p>
      <h1 class="wf-h3">Twelve brand modes, one component set.</h1>
      <p class="wf-body-lg wf-body-secondary">
        The brand menu switches the same Figma variable modes Storybook exposes in its toolbar.
        Open Storybook for the full catalog.
      </p>
      <label class="app__brand">
        <span class="wf-body-sm wf-bold">Brand</span>
        <select v-model="brand">
          <option v-for="item in brands" :key="item.id" :value="item.id">{{ item.label }}</option>
        </select>
      </label>
    </header>
    <section class="app__panel">
      <Button>Continue</Button>
      <Button variant="secondary" icon="none">Cancel</Button>
      <Button size="small" icon="trailing" state="hover">Hover</Button>
      <Button state="disabled">Unavailable</Button>
    </section>
    <section class="app__fields">
      <TextField
        v-model="project"
        label="Project name"
        support
        support-label="Shown on the work order."
      />
      <TextField v-model="query" label="Search" :show-label="false" state="search" />
    </section>
  </div>
</template>

<style scoped>
.app {
  background: var(--color-surface-page);
  color: var(--color-text-body-primary);
  min-height: 100vh;
  padding: var(--space-40) var(--space-24);
}
.app__header {
  display: grid;
  gap: var(--space-12);
  max-width: 720px;
}
.app__brand {
  align-items: center;
  display: flex;
  gap: var(--space-12);
  margin-top: var(--space-8);
}
.app__brand select {
  background: var(--color-surface-primary);
  border: 1px solid var(--color-border-primary);
  border-radius: var(--radius-sm);
  color: var(--color-text-body-primary);
  font: inherit;
  padding: var(--space-8) var(--space-12);
}
.app__panel {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-12);
  margin-top: var(--space-32);
}
.app__fields {
  display: grid;
  gap: var(--space-24);
  margin-top: var(--space-32);
}
</style>
