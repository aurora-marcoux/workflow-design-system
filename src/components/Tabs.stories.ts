import preview from '../../.storybook/preview'
import { expect, fn } from 'storybook/test'

import Tabs from './Tabs.vue'

const meta = preview.meta({
  component: Tabs,
  tags: ['autodocs'],
  parameters: {
    controls: { sort: 'none' },
  },
  args: {
    count: 3,
    value: 0,
    'onUpdate:value': fn(),
  },
  argTypes: {
    count: {
      control: { type: 'range', min: 1, max: 8, step: 1 },
      description: 'How many tabs are in the rail.',
    },
    value: {
      control: 'number',
      description: 'Index of the selected tab. The first tab is 0.',
    },
  },
})

export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const tabs = canvas.getAllByRole('tab')
    await expect(tabs).toHaveLength(3)
    await expect(tabs[0]).toHaveAttribute('aria-selected', 'true')
    await expect(tabs[1]).toHaveAttribute('aria-selected', 'false')
    await userEvent.click(tabs[1])
    await expect(tabs[1]).toHaveAttribute('aria-selected', 'true')
    await expect(tabs[0]).toHaveAttribute('aria-selected', 'false')
    await expect(args['onUpdate:value']).toHaveBeenCalled()
    await userEvent.click(tabs[0])
    tabs[0].blur()
  },
})
