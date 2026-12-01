import preview from '../../.storybook/preview'
import { expect, fn } from 'storybook/test'

import TextField from './TextField.vue'

const states = [
  'default',
  'focused',
  'error',
  'disabled',
  'type-ahead',
  'success',
  'invalid',
  'search',
] as const

const labelDisplay = { category: 'labelDisplay' }

const meta = preview.meta({
  component: TextField,
  tags: ['autodocs'],
  parameters: {
    controls: { sort: 'none' },
  },
  args: {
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
    state: {
      control: 'select',
      options: [...states],
      description:
        'Selects the field state. A value in the field is the filled look, including when state is disabled. default still shows a focus ring when the field is actually focused. success is the confirmed field. invalid shows the clear icon. search is the field with the search button.',
    },
    value: { control: 'text' },
    placeholder: { control: 'text' },
    options: {
      control: 'object',
      description: 'Suggestions shown when state is type-ahead.',
      if: { arg: 'state', eq: 'type-ahead' },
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

export const ErrorState = meta.story({
  name: 'Error',
  args: { state: 'error' },
  play: async ({ canvas }) => {
    const field = canvas.getByRole('textbox', { name: 'Label display' })
    await expect(field).toHaveAttribute('aria-invalid', 'true')
    await expect(field.closest('[data-state]')).toHaveAttribute('data-state', 'error')
  },
})

export const Success = meta.story({
  args: { state: 'success', value: 'Entered Value' },
  play: async ({ canvas }) => {
    const field = canvas.getByRole('textbox', { name: 'Label display' })
    await expect(field).toHaveValue('Entered Value')
    await expect(field.closest('[data-state]')).toHaveAttribute('data-state', 'success')
  },
})

export const TypeAhead = meta.story({
  args: { state: 'type-ahead', value: 'Ente...' },
  play: async ({ args, canvas, userEvent }) => {
    const field = canvas.getByRole('combobox', { name: 'Label display' })
    await expect(field).toHaveValue('Ente...')
    await expect(canvas.getByRole('option', { name: 'Value 1' })).toBeVisible()
    await userEvent.click(canvas.getByRole('option', { name: 'Value 1' }))
    await expect(field).toHaveValue('Value 1')
    await expect(args.onSelect).toHaveBeenCalled()
    await userEvent.clear(field)
    await userEvent.type(field, 'Ente...')
    field.blur()
  },
})

export const Search = meta.story({
  args: {
    state: 'search',
    showLabel: false,
    label: 'Search',
    required: false,
    placeholder: 'Search...',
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
