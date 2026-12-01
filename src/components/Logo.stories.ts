import { computed, inject } from 'vue'
import preview from '../../.storybook/preview'
import { expect } from 'storybook/test'

import { activeBrandKey } from '../brand'
import Logo from './Logo.vue'
import { logos, type LogoBrand } from './logos'

const available = (Object.entries(logos) as [LogoBrand, (typeof logos)[LogoBrand]][])
  .filter((entry): entry is [LogoBrand, NonNullable<(typeof logos)[LogoBrand]>] => entry[1] !== undefined)
  .map(([brand, asset]) => ({ brand, label: asset.label }))

const meta = preview.meta({
  component: Logo,
  tags: ['autodocs'],
  args: {
    brand: 'current',
  },
  argTypes: {
    brand: {
      control: 'select',
      options: [
        'current',
        'acme',
        'am',
        'astros',
        'cinch',
        'costco',
        'crane',
        'daikin',
        'fidelity',
        'greentech',
        'homesolutions',
        'landrys',
        'old-republic',
      ],
      description:
        'Current follows the Brand toolbar. Pick a brand to pin that logo. Daikin uses the 3E mark.',
    },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Shows the logo for the active brand. Every brand mode has artwork. Daikin uses the 3E mark.',
      },
    },
  },
})

export const Default = meta.story({
  render: (args) => ({
    components: { Logo },
    setup() {
      const active = inject(activeBrandKey, null)
      const missing = computed(
        () => !logos[args.brand === 'current' ? (active?.value ?? 'greentech') : args.brand],
      )
      return { args, available, missing }
    },
    template: `
      <div style="display: grid; gap: 28px; justify-items: start;">
        <div>
          <Logo :brand="args.brand" />
          <p v-if="missing" class="wf-body-md" style="margin: 12px 0 0;">This brand does not have a logo.</p>
        </div>
        <section style="display: grid; gap: 16px;">
          <h2 class="wf-h6">Available logos</h2>
          <div v-for="item in available" :key="item.brand" style="display: grid; gap: 8px;">
            <span class="wf-body-md">{{ item.label }}</span>
            <Logo :brand="item.brand" />
          </div>
        </section>
      </div>
    `,
  }),
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole('img', { name: 'GreenTech' })).toHaveLength(2)
    await expect(canvas.queryByText('This brand does not have a logo.')).toBeNull()
    await expect(canvas.getByRole('img', { name: 'Acme' })).toBeVisible()
    await expect(canvas.getByRole('img', { name: 'Astros' })).toBeVisible()
    await expect(canvas.getByRole('img', { name: 'Cinch' })).toBeVisible()
    await expect(canvas.getByRole('img', { name: 'Costco' })).toBeVisible()
    await expect(canvas.getByRole('img', { name: 'Crane' })).toBeVisible()
    await expect(canvas.getByRole('img', { name: 'Home Solutions' })).toBeVisible()
    await expect(canvas.getByRole('img', { name: 'Daikin' })).toBeVisible()
    await expect(canvas.getByRole('img', { name: 'Fidelity' })).toBeVisible()
    await expect(canvas.getByRole('img', { name: 'Landrys' })).toBeVisible()
    await expect(canvas.getByRole('img', { name: 'AM Conservation' })).toBeVisible()
    await expect(canvas.getByRole('img', { name: 'Old Republic' })).toBeVisible()
  },
})
