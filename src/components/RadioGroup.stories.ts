import { nextTick } from 'vue'
import preview from '../../.storybook/preview'
import { expect, fn } from 'storybook/test'

import RadioGroup from './RadioGroup.vue'

const labelDisplay = { category: 'labelDisplay' }

const meta = preview.meta({
  component: RadioGroup,
  tags: ['autodocs'],
  parameters: {
    controls: { sort: 'none' },
    docs: {
      description: {
        component:
          'A label with a list of radio buttons under it. Selecting one clears the others. The label can be hidden, marked required, and given a support line.',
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
    value: '',
    onChange: fn(),
  },
  argTypes: {
    showLabel: {
      control: 'boolean',
      description: 'Shows the label above the radios.',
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
      description: 'The radios under the label. Each one has a label and a value.',
    },
    value: {
      control: 'text',
      description: 'The value of the selected radio. Empty selects none.',
    },
  },
})

export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const group = canvas.getByRole('radiogroup', { name: /Label display/ })
    await expect(canvas.getByText('*')).toBeVisible()
    await expect(canvas.queryByText('Support text here')).toBeNull()
    const radios = () => canvas.getAllByRole('radio', { name: 'Text' })
    await expect(radios()).toHaveLength(5)
    await expect(radios()[0]).not.toBeChecked()
    await userEvent.click(radios()[0])
    await expect(radios()[0]).toBeChecked()
    await expect(args.onChange).toHaveBeenCalledWith('1')
    await userEvent.click(radios()[1])
    await expect(radios()[0]).not.toBeChecked()
    await expect(radios()[1]).toBeChecked()
    await expect(args.onChange).toHaveBeenLastCalledWith('2')
    group.dispatchEvent(new Event('wf-restore'))
    await nextTick()
    await expect(radios()[1]).not.toBeChecked()
    radios()[1].blur()
  },
})
