import preview from '../../.storybook/preview'
import { expect, fn } from 'storybook/test'

import SymbolTextField from './SymbolTextField.vue'

const meta = preview.meta({
  component: SymbolTextField,
  tags: ['autodocs'],
  parameters: {
    controls: { sort: 'none' },
    docs: {
      description: {
        component:
          'A symbol text field. Currency keeps the dollar on the left. Percentage keeps the percent on the right. The symbol well stays gray. Focus and error draw a thicker border on the value. Disabled grays the value. A value in the field is the filled look.',
      },
    },
  },
  args: {
    variant: 'currency',
    state: 'default',
    value: '',
    showLabel: true,
    label: 'Label',
    required: true,
    'onUpdate:value': fn(),
  },
  argTypes: {
    variant: {
      control: 'inline-radio',
      options: ['currency', 'percentage'],
      description: 'Currency puts $ on the left. Percentage puts % on the right.',
    },
    state: {
      control: 'inline-radio',
      options: ['default', 'focused', 'error', 'disabled'],
      description:
        'Chrome for the value. A value in the field is the filled look. default still shows a focus ring when the field is actually focused.',
    },
    value: { control: 'text', description: 'Text in the field.' },
    showLabel: {
      control: 'boolean',
      description: 'Shows the label above the field. The label stays the accessible name when this is off.',
    },
    label: { control: 'text', description: 'The label above the field.', if: { arg: 'showLabel', truthy: true } },
    required: {
      control: 'boolean',
      description: 'Draws the required asterisk.',
      if: { arg: 'showLabel', truthy: true },
    },
  },
})

export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const field = canvas.getByRole('textbox', { name: 'Label' })
    await expect(canvas.getByText('$', { hidden: true })).toBeVisible()
    await expect(canvas.queryByText('%')).toBeNull()
    await userEvent.type(field, '1000')
    await expect(field).toHaveValue('1000')
    await expect(args['onUpdate:value']).toHaveBeenCalled()
    await userEvent.clear(field)
    field.blur()
  },
})

export const Percentage = meta.story({
  args: { variant: 'percentage' },
  play: async ({ canvas, userEvent }) => {
    const field = canvas.getByRole('textbox', { name: 'Label' })
    await expect(canvas.getByText('%', { hidden: true })).toBeVisible()
    await expect(canvas.queryByText('$')).toBeNull()
    await userEvent.type(field, '12.5')
    await expect(field).toHaveValue('12.5')
    await userEvent.clear(field)
    field.blur()
  },
})

export const Focused = meta.story({
  args: { state: 'focused' },
  play: async ({ canvas }) => {
    const field = canvas.getByRole('textbox', { name: 'Label' })
    await expect(field).toHaveStyle({ borderTopWidth: '2px', borderTopColor: 'rgb(65, 159, 196)' })
  },
})

export const ErrorState = meta.story({
  name: 'Error',
  args: { state: 'error' },
  play: async ({ canvas }) => {
    const field = canvas.getByRole('textbox', { name: 'Label' })
    await expect(field).toHaveAttribute('aria-invalid', 'true')
    await expect(field).toHaveStyle({ borderTopWidth: '2px' })
  },
})

export const Disabled = meta.story({
  args: { state: 'disabled' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('textbox', { name: 'Label' })).toBeDisabled()
  },
})

export const Filled = meta.story({
  args: { value: '1,000.00' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('textbox', { name: 'Label' })).toHaveValue('1,000.00')
    await expect(canvas.getByText('$', { hidden: true })).toBeVisible()
  },
})

export const DisabledFilled = meta.story({
  args: { state: 'disabled', value: '1,000.00' },
  play: async ({ canvas }) => {
    const field = canvas.getByRole('textbox', { name: 'Label' })
    await expect(field).toBeDisabled()
    await expect(field).toHaveValue('1,000.00')
  },
})

export const Unlabeled = meta.story({
  args: { showLabel: false },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.queryByText('Label')).toBeNull()
    const field = canvas.getByRole('textbox', { name: 'Label' })
    await userEvent.type(field, '20')
    await expect(field).toHaveValue('20')
    await userEvent.clear(field)
    field.blur()
  },
})
