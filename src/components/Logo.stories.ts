import preview from '../../.storybook/preview'
import { expect } from 'storybook/test'

import Logo from './Logo.vue'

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
        'Current follows the Brand toolbar. Pick a brand to pin that logo.',
    },
  },
  parameters: {
    pageBackground: false,
    docs: {
      description: {
        component:
          'Shows one logo. Current follows the Brand toolbar. Pick a brand to pin that logo.',
      },
    },
  },
})

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('img', { name: 'GreenTech' })).toBeVisible()
    await expect(canvas.getAllByRole('img')).toHaveLength(1)
  },
})
