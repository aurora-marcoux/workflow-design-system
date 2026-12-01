import addonA11y from '@storybook/addon-a11y'
import addonDocs from '@storybook/addon-docs'
import { definePreview } from '@storybook/vue3-vite'
import { computed, h, provide, resolveComponent, watch } from 'vue'

import { activeBrandKey } from '../src/brand'
import { brands, defaultBrand } from '../src/modes'
import '../src/styles/tokens.css'
import '../src/styles/base.css'

export default definePreview({
  // Storybook 11 composes only the addons listed here. Addon entries in main.ts
  // still load their manager UI, but their preview annotations (including the
  // docs renderer) are dropped unless they are passed in.
  addons: [addonDocs(), addonA11y()],
  globalTypes: {
    brand: {
      description: 'Brand mode',
      toolbar: {
        icon: 'paintbrush',
        dynamicTitle: true,
        items: brands.map((brand) => ({ value: brand.id, title: brand.label })),
      },
    },
  },
  initialGlobals: {
    brand: defaultBrand,
  },
  decorators: [
    (_story, context) => ({
      setup() {
        // Storybook keeps the Vue app mounted when the toolbar changes, and only
        // mutates this reactive globals object. Reading it here lets the canvas
        // attribute update; a stale data-brand would hide the new tokens.
        const brand = computed(() => context.globals.brand || defaultBrand)
        provide(activeBrandKey, brand)
        watch(
          brand,
          (value) => {
            if (typeof document !== 'undefined') {
              document.documentElement.dataset.brand = value
            }
          },
          { immediate: true },
        )
        return () => {
          const storyComponent = resolveComponent('story')
          const background =
            context.parameters.pageBackground === false ? 'transparent' : 'var(--color-surface-page)'
          return h(
            'div',
            {
              class: 'wf-canvas',
              'data-brand': brand.value,
              style: `background:${background}; color:var(--color-text-body-primary); padding:24px;`,
            },
            [h(storyComponent)],
          )
        }
      },
    }),
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    layout: 'centered',
  },
})
