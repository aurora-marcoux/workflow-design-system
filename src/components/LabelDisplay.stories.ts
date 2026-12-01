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
    supportLabel: 'Subtext to',
  },
  argTypes: {
    label: { control: 'text' },
    required: {
      control: 'boolean',
      description: 'Draws the asterisk in error/900. The Figma property is Required?.',
    },
    support: {
      control: 'boolean',
      description: 'Shows the support line under the label. The Figma property is support-text.',
    },
    supportLabel: {
      name: 'Support label',
      control: 'text',
      description: 'Copy for the support line, in text/body-secondary.',
      if: { arg: 'support', truthy: true },
    },
    forId: { control: false, table: { disable: true } },
  },
})

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Label display')).toBeVisible()
    await expect(canvas.queryByText('*')).toBeNull()
    await expect(canvas.queryByText('Subtext to')).toBeNull()
  },
})
