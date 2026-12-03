import preview from '../../.storybook/preview'
import { expect, fn } from 'storybook/test'

import CheckboxGroup from './CheckboxGroup.vue'

const labelDisplay = { category: 'labelDisplay' }

const meta = preview.meta({
  component: CheckboxGroup,
  tags: ['autodocs'],
  parameters: {
    controls: { sort: 'none' },
    docs: {
      description: {
        component:
          'A label with a list of checkboxes under it. Checking a box adds its value. The label can be hidden, marked required, and given a support line.',
      },
    },
  },
  args: {
    showLabel: true,
    label: 'Label display',
    required: true,
    support: false,
    supportLabel: 'Support text here',
    options: [
      { label: 'Text', value: '1' },
      { label: 'Text', value: '2' },
      { label: 'Text', value: '3' },
      { label: 'Text', value: '4' },
      { label: 'Text', value: '5' },
    ],
    value: [],
    onChange: fn(),
  },
  argTypes: {
    showLabel: {
      control: 'boolean',
      description: 'Shows the label above the checkboxes.',
      table: labelDisplay,
    },
    label: {
      control: 'text',
      description: 'The heading for the group. Shown when showLabel is on.',
      if: { arg: 'showLabel', truthy: true },
      table: labelDisplay,
    },
    required: {
      control: 'boolean',
      description: 'Draws the required asterisk.',
      table: labelDisplay,
    },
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
    options: {
      control: 'object',
      description: 'The checkboxes under the label. Each one has a label and a value.',
    },
    value: {
      control: 'object',
      description: 'The values of the checked boxes.',
    },
  },
})

export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole('group', { name: /Label display/ })).toBeVisible()
    await expect(canvas.getByText('*')).toBeVisible()
    await expect(canvas.queryByText('Support text here')).toBeNull()
    const boxes = () => canvas.getAllByRole('checkbox', { name: 'Text' })
    await expect(boxes()).toHaveLength(5)
    await expect(boxes()[0]).not.toBeChecked()
    await userEvent.click(boxes()[0])
    await expect(boxes()[0]).toBeChecked()
    await expect(args.onChange).toHaveBeenCalledWith(['1'])
    await userEvent.click(boxes()[0])
    await expect(boxes()[0]).not.toBeChecked()
    boxes()[0].blur()
  },
})
