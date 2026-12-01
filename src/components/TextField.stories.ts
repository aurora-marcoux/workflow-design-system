import preview from '../../.storybook/preview'
import { expect, fn } from 'storybook/test'

import TextField from './TextField.vue'

const states = [
  'default',
  'focused',
  'filled',
  'error',
  'disabled',
  'disabled-filled',
  'type-ahead',
  'success',
  'invalid',
  'search',
] as const

const meta = preview.meta({
  component: TextField,
  tags: ['autodocs'],
  args: {
    label: 'Label display',
    showLabel: true,
    required: true,
    support: false,
    supportLabel: 'Subtext to',
    modelValue: '',
    placeholder: '',
    state: 'default',
    options: ['Value 1', 'Value 2'],
    onSearch: fn(),
    onSelect: fn(),
  },
  argTypes: {
    label: { control: 'text' },
    showLabel: {
      control: 'boolean',
      description: 'The display text field label property. Off matches the bare text field.',
    },
    required: { control: 'boolean' },
    support: {
      control: 'boolean',
      description: 'Shows the support line under the label.',
    },
    supportLabel: {
      name: 'Support label',
      control: 'text',
      description: 'Copy for the support line. Used when Support is on.',
      if: { arg: 'support', truthy: true },
    },
    modelValue: { control: 'text', name: 'Value' },
    placeholder: { control: 'text' },
    state: {
      control: 'select',
      options: [...states],
      description:
        'Pins a Figma text field state. Default and filled still take a real focus ring. Success is Type Ahead - Clear. Invalid is Type Ahead - Error. Search covers the empty and filled search fields; the placeholder and value decide which.',
    },
    options: { control: 'object' },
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

export const Focused = meta.story({
  args: { state: 'focused' },
  play: async ({ canvas }) => {
    const field = canvas.getByRole('textbox', { name: 'Label display' })
    await expect(field.closest('[data-state]')).toHaveAttribute('data-state', 'focused')
  },
})

export const Filled = meta.story({
  args: { state: 'filled', modelValue: 'Entered Value' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('textbox', { name: 'Label display' })).toHaveValue(
      'Entered Value',
    )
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

export const Disabled = meta.story({
  args: { state: 'disabled' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('textbox', { name: 'Label display' })).toBeDisabled()
  },
})

export const DisabledFilled = meta.story({
  args: { state: 'disabled-filled', modelValue: 'Entered Value' },
  play: async ({ canvas }) => {
    const field = canvas.getByRole('textbox', { name: 'Label display' })
    await expect(field).toBeDisabled()
    await expect(field).toHaveValue('Entered Value')
  },
})

export const TypeAhead = meta.story({
  args: { state: 'type-ahead', modelValue: 'Ente...' },
  play: async ({ args, canvas, userEvent }) => {
    const field = canvas.getByRole('combobox', { name: 'Label display' })
    await expect(field).toHaveValue('Ente...')
    await userEvent.click(canvas.getByRole('option', { name: 'Value 1' }))
    await expect(field).toHaveValue('Value 1')
    await expect(args.onSelect).toHaveBeenCalled()
    await userEvent.clear(field)
    await userEvent.type(field, 'Ente...')
    field.blur()
  },
})

export const Success = meta.story({
  args: { state: 'success', modelValue: 'Entered Value' },
  play: async ({ canvas }) => {
    const field = canvas.getByRole('textbox', { name: 'Label display' })
    await expect(field).toHaveValue('Entered Value')
    await expect(field.closest('[data-state]')).toHaveAttribute('data-state', 'success')
  },
})

export const Invalid = meta.story({
  args: { state: 'invalid', modelValue: 'Entered Value' },
  play: async ({ canvas }) => {
    const field = canvas.getByRole('textbox', { name: 'Label display' })
    await expect(field).toHaveAttribute('aria-invalid', 'true')
    await expect(field.closest('.wf-field__control')?.querySelector('.mdi-close')).toBeTruthy()
  },
})

export const SearchEmpty = meta.story({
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

export const SearchValue = meta.story({
  args: {
    state: 'search',
    showLabel: false,
    label: 'Search',
    required: false,
    modelValue: 'Entered Value',
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('textbox', { name: 'Search' })).toHaveValue('Entered Value')
  },
})
