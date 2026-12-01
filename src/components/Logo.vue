<script setup lang="ts">
import { computed, inject, ref } from 'vue'
import { activeBrandKey } from '../brand'
import { useActiveBrand } from '../useActiveBrand'
import { logos, type LogoBrand } from './logos'

const props = withDefaults(
  defineProps<{
    /**
     * Which logo to show. Current follows the active brand.
     * 3E is not a brand mode; set it here to show that mark.
     */
    brand?: LogoBrand | 'current'
  }>(),
  { brand: 'current' },
)

const host = ref<HTMLElement | null>(null)
const provided = inject(activeBrandKey, null)
const observed = useActiveBrand(host)
const active = computed(() => provided?.value ?? observed.value)
const asset = computed(() => logos[props.brand === 'current' ? active.value : props.brand])
</script>

<template>
  <span ref="host" class="wf-logo-host">
    <img
      v-if="asset?.kind === 'image'"
      class="wf-logo"
      :src="asset.src"
      :width="asset.width"
      :height="asset.height"
      :alt="asset.label"
    />
    <span
      v-else-if="asset?.kind === 'parts'"
      class="wf-logo wf-logo--parts"
      role="img"
      :aria-label="asset.label"
      :style="{ width: `${asset.width}px`, height: `${asset.height}px` }"
    >
      <img
        v-for="part in asset.parts"
        :key="part.src"
        :src="part.src"
        alt=""
        aria-hidden="true"
        :class="{ 'wf-logo__flip': part.flip }"
        :style="{ left: part.left, top: part.top }"
      />
    </span>
  </span>
</template>

<style scoped>
.wf-logo-host {
  display: contents;
}

.wf-logo {
  display: block;
}

.wf-logo--parts {
  position: relative;
}

.wf-logo--parts img {
  position: absolute;
}

.wf-logo__flip {
  transform: scaleY(-1);
}
</style>
