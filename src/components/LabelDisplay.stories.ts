import preview from '../../.storybook/preview'
import { expect } from 'storybook/test'

import LabelDisplay from './LabelDisplay.vue'

const meta = preview.meta({
  component: LabelDisplay,
  tags: ['autodocs'],
  args: {
    label: 'Label display',
    required: false,
    support: false,
    supportLabel: 'Support text here',
  },
  argTypes: {
    label: { control: 'text' },
    required: {
      control: 'boolean',
      description: 'Draws the required asterisk.',
    },
    support: {
      control: 'boolean',
      description: 'Shows the support line under the label.',
    },
    supportLabel: {
      control: 'text',
      description: 'Copy for the support line. Shown when support is on.',
      if: { arg: 'support', truthy: true },
    },
    forId: { control: false, table: { disable: true } },
  },
})

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Label display')).toBeVisible()
    await expect(canvas.queryByText('*')).toBeNull()
    await expect(canvas.queryByText('Support text here')).toBeNull()
  },
})
