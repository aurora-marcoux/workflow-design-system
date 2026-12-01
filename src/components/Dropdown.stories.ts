import { nextTick } from 'vue'
import preview from '../../.storybook/preview'
import { expect, fn } from 'storybook/test'

import Dropdown from './Dropdown.vue'

const states = ['default', 'opened', 'disabled'] as const

const labelDisplay = { category: 'labelDisplay' }

const meta = preview.meta({
  component: Dropdown,
  tags: ['autodocs'],
  parameters: {
    controls: { sort: 'none' },
    docs: {
      description: {
        component:
          'A dropdown field. Empty shows Select.... A value is the selected option. Hover and the selected option are styles in the menu.',
      },
    },
  },
  args: {
    state: 'default',
    value: '',
    options: ['Value 1', 'Value 2', 'Value 3', 'Value 4', 'Value 5'],
    showLabel: true,
    label: 'Label display',
    required: true,
    support: false,
    supportLabel: 'Support text here',
    onSelect: fn(),
  },
  argTypes: {
    state: {
      control: 'select',
      options: [...states],
      description:
        'default is closed. opened pins the menu open. disabled keeps the field closed. Clicking the field opens the menu while the state is default.',
    },
    value: {
      control: 'text',
      description: 'The selected option. Empty shows Select...',
    },
    options: {
      control: 'object',
      description: 'Options in the menu.',
    },
    showLabel: {
      control: 'boolean',
      description: 'Shows the label above the field.',
      table: labelDisplay,
    },
    label: { control: 'text', table: labelDisplay },
    required: { control: 'boolean', table: labelDisplay },
    support: {
      control: 'boolean',
      description: 'Shows the support line under the label.',
      table: labelDisplay,
    },
    supportLabel: {
      control: 'text',
      description: 'Copy for the support line. Shown when support is on.',
      if: { arg: 'support', truthy: true },
      table: labelDisplay,
    },
  },
})

export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: /Label display/ })
    await expect(trigger).toHaveTextContent('Select...')
    await expect(trigger).toHaveAttribute('aria-expanded', 'false')
    await expect(canvas.queryByRole('listbox')).toBeNull()
    await userEvent.click(trigger)
    await expect(trigger).toHaveAttribute('aria-expanded', 'true')
    await expect(canvas.getByRole('option', { name: 'Value 1' })).toBeVisible()
    await expect(canvas.getByRole('option', { name: 'Value 5' })).toBeVisible()
    await userEvent.hover(canvas.getByRole('option', { name: 'Value 2' }))
    await userEvent.click(canvas.getByRole('option', { name: 'Value 1' }))
    await expect(trigger).toHaveTextContent('Value 1')
    await expect(trigger).toHaveAttribute('aria-expanded', 'false')
    await expect(canvas.queryByRole('listbox')).toBeNull()
    await expect(args.onSelect).toHaveBeenCalled()
    trigger.dispatchEvent(new Event('wf-restore', { bubbles: true }))
    await nextTick()
    await expect(trigger).toHaveTextContent('Select...')
    await expect(canvas.queryByRole('listbox')).toBeNull()
    trigger.blur()
  },
})
