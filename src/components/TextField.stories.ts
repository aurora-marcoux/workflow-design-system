import preview from '../../.storybook/preview'
import { expect, fn } from 'storybook/test'

import TextField from './TextField.vue'

const states = ['default', 'focused', 'error', 'disabled', 'success'] as const

const labelControls = { category: 'label' }

const meta = preview.meta({
  component: TextField,
  tags: ['autodocs'],
  parameters: {
    controls: { sort: 'none' },
  },
  args: {
    variant: 'default',
    state: 'default',
    value: '',
    placeholder: '',
    options: ['Value 1', 'Value 2'],
    symbol: '$',
    symbolPosition: 'leading',
    showLabel: true,
    label: 'Label',
    required: true,
    support: false,
    supportLabel: 'Support text here',
    onSelect: fn(),
  },
  argTypes: {
    variant: {
      control: 'inline-radio',
      options: ['default', 'typeAhead', 'phone', 'symbol'],
      description:
        'default is a plain field. typeAhead suggests while a value is being typed. phone accepts 10 digits and fills in the parentheses and dash. symbol places a character on the leading or trailing side.',
    },
    state: {
      control: 'select',
      options: [...states],
      description:
        'Chrome for the field. A value in the field is the filled look. default still shows a focus ring when the field is actually focused. success is the confirmed field.',
    },
    value: { control: 'text' },
    placeholder: { control: 'text' },
    options: {
      control: 'object',
      description: 'Suggestions offered while typing. Shown when variant is typeAhead.',
      if: { arg: 'variant', eq: 'typeAhead' },
    },
    symbol: {
      control: 'text',
      description: 'Character shown beside the field, such as $ or %.',
      if: { arg: 'variant', eq: 'symbol' },
    },
    symbolPosition: {
      control: 'inline-radio',
      options: ['leading', 'trailing'],
      description: 'Which side of the field the symbol sits on.',
      if: { arg: 'variant', eq: 'symbol' },
    },
    showLabel: {
      control: 'boolean',
      description: 'Shows the label above the field.',
      table: labelControls,
    },
    label: { control: 'text', table: labelControls },
    required: { control: 'boolean', table: labelControls },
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
  },
})

export const Default = meta.story({
  play: async ({ canvas, userEvent }) => {
    const field = canvas.getByRole('textbox', { name: 'Label' })
    await userEvent.click(field)
    await userEvent.type(field, 'Hello')
    await expect(field).toHaveValue('Hello')
    await userEvent.clear(field)
    field.blur()
  },
})

export const TypeAhead = meta.story({
  args: { variant: 'typeAhead' },
  play: async ({ args, canvas, userEvent }) => {
    const field = canvas.getByRole('combobox', { name: 'Label' })
    await expect(canvas.queryByRole('listbox')).toBeNull()
    await userEvent.click(field)
    await userEvent.type(field, 'Val')
    await expect(canvas.getByRole('status', { name: 'Loading' })).toBeVisible()
    await expect(canvas.getByRole('option', { name: 'Value 1' })).toBeVisible()
    await expect(canvas.getByRole('option', { name: 'Value 2' })).toBeVisible()
    await userEvent.click(canvas.getByRole('option', { name: 'Value 1' }))
    await expect(field).toHaveValue('Value 1')
    await expect(args.onSelect).toHaveBeenCalled()
    await expect(canvas.queryByRole('listbox')).toBeNull()
    await expect(canvas.queryByRole('status', { name: 'Loading' })).toBeNull()
    await userEvent.clear(field)
    field.blur()
    await expect(field).toHaveValue('')
  },
})

export const Phone = meta.story({
  args: { variant: 'phone' },
  play: async ({ canvas, userEvent }) => {
    const field = canvas.getByRole('textbox', { name: 'Label' })
    await expect(field).toHaveAttribute('placeholder', '(___) ___-____')
    await userEvent.type(field, '12ab34567890123')
    await expect(field).toHaveValue('(123) 456-7890')
    await userEvent.type(field, '{Backspace}')
    await expect(field).toHaveValue('(123) 456-789')
    await userEvent.clear(field)
    await expect(field).toHaveValue('')
    field.blur()
  },
})

export const Symbol = meta.story({
  args: { variant: 'symbol', symbol: '$', symbolPosition: 'leading' },
  play: async ({ canvas, userEvent }) => {
    const field = canvas.getByRole('textbox', { name: 'Label' })
    const mark = canvas.getByText('$')
    await expect(mark.compareDocumentPosition(field) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    await userEvent.type(field, '1,000.00')
    await expect(field).toHaveValue('1,000.00')
    await userEvent.clear(field)
    field.blur()
  },
})
