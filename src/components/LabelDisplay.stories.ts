import preview from '../../.storybook/preview'
import { expect } from 'storybook/test'

import LabelDisplay from './LabelDisplay.vue'

const labelControls = { category: 'label' }

const meta = preview.meta({
  component: LabelDisplay,
  tags: ['autodocs'],
  parameters: {
    controls: { sort: 'none' },
    docs: {
      description: {
        component: 'A label above a plain-text value.',
      },
    },
  },
  args: {
    label: 'Label display',
    required: true,
    support: false,
    supportLabel: 'Support text here',
    value: 'Value',
  },
  argTypes: {
    label: { control: 'text', table: labelControls },
    required: {
      control: 'boolean',
      description: 'Draws the required asterisk.',
      table: labelControls,
    },
    support: {
      control: 'boolean',
      description: 'Shows the support line under the label.',
      table: labelControls,
    },
    supportLabel: {
      control: 'text',
      description: 'Copy for the support line. Shown when support is on.',
      if: { arg: 'support', truthy: true },
      table: labelControls,
    },
    value: {
      control: 'text',
      description: 'The plain text under the label.',
    },
  },
})

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Label display')).toBeVisible()
    await expect(canvas.getByText('*')).toBeVisible()
    const value = canvas.getByText('Value')
    await expect(value).toBeVisible()
    await expect(value).toHaveStyle({ fontSize: '16px', lineHeight: '24px', fontWeight: '400' })
    await expect(canvas.queryByText('Support text here')).toBeNull()
  },
})
