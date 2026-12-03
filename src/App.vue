<script setup lang="ts">
import { provide, ref } from 'vue'
import { activeBrandKey } from './brand'
import Button from './components/Button.vue'
import Card from './components/Card.vue'
import Checkbox from './components/Checkbox.vue'
import CheckboxGroup from './components/CheckboxGroup.vue'
import Drawer from './components/Drawer.vue'
import Dropdown from './components/Dropdown.vue'
import Header from './components/Header.vue'
import Modal from './components/Modal.vue'
import QuantityStepper from './components/QuantityStepper.vue'
import RadioGroup from './components/RadioGroup.vue'
import Search from './components/Search.vue'
import SectionButton from './components/SectionButton.vue'
import Tabs from './components/Tabs.vue'
import Toast from './components/Toast.vue'
import Toggle from './components/Toggle.vue'
import TextField from './components/TextField.vue'
import { brands, defaultBrand, type BrandId } from './modes'

const brand = ref<BrandId>(defaultBrand)
provide(activeBrandKey, brand)
const amount = ref('')
const rate = ref('')
const quantity = ref(0)
const project = ref('')
const query = ref('')
const phone = ref('')
const heatPump = ref<'default' | 'selected' | 'disabled'>('default')
const trade = ref('')
const filter = ref(false)
const alerts = ref(false)
const services = ref<string[]>([])
const visit = ref('')
const details = ref(false)
const review = ref(false)
const tab = ref(0)
</script>

<template>
  <div class="app" :data-brand="brand">
    <Header />
    <div class="app__body">
    <header class="app__header">
      <p class="wf-body-sm wf-body-secondary">Workflow Design System</p>
      <h1 class="wf-h3">Twelve brand modes, one component set.</h1>
      <p class="wf-body-lg wf-body-secondary">
        The brand menu switches the same modes the Storybook toolbar uses.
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
      <Button variant="secondary" icon="none" @click="details = true">System details</Button>
      <Button variant="secondary" icon="none" @click="review = true">Review order</Button>
    </section>
    <section class="app__fields">
      <Tabs v-model:value="tab" :count="3" />
      <Toast />
      <Toast variant="error" />
      <Toast variant="info" />
      <QuantityStepper v-model:value="quantity" />
      <TextField
        v-model:value="project"
        label="Project name"
        support
        support-label="Shown on the work order."
      />
      <TextField v-model:value="phone" label="Phone" variant="phone" />
      <TextField
        v-model:value="amount"
        label="Amount"
        variant="symbol"
        symbol="$"
        symbol-position="leading"
      />
      <TextField
        v-model:value="rate"
        label="Rate"
        variant="symbol"
        symbol="%"
        symbol-position="trailing"
      />
      <SectionButton v-model:state="heatPump" label="Heat pump" supporting-label="North side" />
      <Search v-model:value="query" />
      <Dropdown
        v-model:value="trade"
        label="Trade"
        support
        support-label="Shown on the work order."
        :options="['HVAC', 'Plumbing', 'Electrical']"
      />
      <Checkbox v-model:checked="filter" label="Include filter replacement" />
      <Toggle v-model:checked="alerts" label="Email alerts" />
      <RadioGroup
        v-model:value="visit"
        label="Visit window"
        :options="[
          { label: 'Morning', value: 'morning' },
          { label: 'Afternoon', value: 'afternoon' },
          { label: 'Evening', value: 'evening' },
        ]"
      />
      <CheckboxGroup
        v-model:value="services"
        label="Included services"
        :options="[
          { label: 'Filter replacement', value: 'filter' },
          { label: 'Coil cleaning', value: 'coil' },
          { label: 'Thermostat check', value: 'thermostat' },
        ]"
      />
      <Modal
        v-model:open="review"
        title="Review order"
        description="Confirm the visit window and the services on this work order."
        secondary-label="Keep editing"
        primary-label="Confirm"
      />
      <Drawer v-model:open="details" variant="desktop" title="System details">
        <p class="app__note">Two-stage heat pump on the north side. Filter size 20 by 25.</p>
      </Drawer>
      <Card title="My system">
        <p class="app__note">Two-stage heat pump on the north side. Filter size 20 by 25.</p>
      </Card>
    </section>
    </div>
  </div>
</template>

<style scoped>
.app {
  background: var(--color-surface-page);
  color: var(--color-text-body-primary);
  min-height: 100vh;
}
.app__body {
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
.app__note {
  margin: 0;
  max-width: 482px;
}
</style>
