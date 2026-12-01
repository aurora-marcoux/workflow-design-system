import addonA11y from '@storybook/addon-a11y'
import addonDocs from '@storybook/addon-docs'
import { definePreview } from '@storybook/vue3-vite'
import { h, resolveComponent } from 'vue'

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
      description: 'Figma alias and mapped variable mode',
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
    (story, context) => {
      const brand = context.globals.brand || defaultBrand
      if (typeof document !== 'undefined') {
        document.documentElement.dataset.brand = brand
      }
      return {
        setup() {
          return () => {
            const storyComponent = resolveComponent('story')
            return h(
              'div',
              {
                class: 'wf-canvas',
                'data-brand': brand,
                style:
                  'background:var(--color-surface-page); color:var(--color-text-body-primary); padding:24px;',
              },
              [h(storyComponent)],
            )
          }
        },
      }
    },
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
