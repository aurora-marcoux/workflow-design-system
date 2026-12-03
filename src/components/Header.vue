<script setup lang="ts">
import Logo from './Logo.vue'

export type HeaderDevice = 'web' | 'tablet' | 'mobile'

withDefaults(
  defineProps<{
    /** web is 72px with wide padding. tablet and mobile are 64px with tighter padding. */
    device?: HeaderDevice
  }>(),
  {
    device: 'web',
  },
)
</script>

<template>
  <header class="wf-header" :data-device="device">
    <Logo />
  </header>
</template>

<style scoped>
.wf-header {
  align-items: center;
  background: var(--color-surface-page);
  box-sizing: border-box;
  display: flex;
  width: 100%;
}

.wf-header[data-device='web'] {
  height: 72px;
  padding: 0 var(--space-64);
}

.wf-header[data-device='tablet'],
.wf-header[data-device='mobile'] {
  height: 64px;
  padding: 0 var(--space-24);
}
</style>
