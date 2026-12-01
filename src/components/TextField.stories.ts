import preview from '../../.storybook/preview'
import { expect, fn } from 'storybook/test'

import TextField from './TextField.vue'

const states = ['default', 'focused', 'error', 'disabled', 'success'] as const

const labelDisplay = { category: 'labelDisplay' }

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
    showLabel: true,
    label: 'Label display',
    required: true,
    support: false,
    supportLabel: 'Support text here',
    onSearch: fn(),
    onSelect: fn(),
  },
  argTypes: {
    variant: {
      control: 'inline-radio',
      options: ['default', 'typeAhead', 'search'],
      description:
        'default is a plain field. typeAhead suggests while a value is being typed. search adds the search button.',
    },
    state: {
      control: 'select',
      options: [...states],
      description:
        'Chrome for the field. A value in the field is the filled look. default still shows a focus ring when the field is actually focused. success is the confirmed field. Search uses default, focused, and disabled.',
    },
    value: { control: 'text' },
    placeholder: { control: 'text' },
    options: {
      control: 'object',
      description: 'Suggestions offered while typing. Shown when variant is typeAhead.',
      if: { arg: 'variant', eq: 'typeAhead' },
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
  play: async ({ canvas, userEvent }) => {
    const field = canvas.getByRole('textbox', { name: 'Label display' })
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
    const field = canvas.getByRole('combobox', { name: 'Label display' })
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

export const Search = meta.story({
  args: {
    variant: 'search',
    showLabel: false,
    label: 'Search',
    required: false,
    placeholder: 'Search...',
  },
  argTypes: {
    state: {
      options: ['default', 'focused', 'disabled'],
      description: 'Search uses default, focused, and disabled.',
    },
  },
  play: async ({ args, canvas, userEvent }) => {
    const field = canvas.getByRole('textbox', { name: 'Search' })
    await expect(field).toHaveAttribute('placeholder', 'Search...')
    const button = canvas.getByRole('button', { name: 'Search' })
    await userEvent.click(button)
    await expect(args.onSearch).toHaveBeenCalled()
    button.blur()
  },
})
