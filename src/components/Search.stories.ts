import preview from '../../.storybook/preview'
import { expect, fn } from 'storybook/test'

import Search from './Search.vue'

const meta = preview.meta({
  component: Search,
  tags: ['autodocs'],
  parameters: {
    controls: { sort: 'none' },
    docs: {
      description: {
        component: 'A search field. The button and the Enter key both submit the text in the field.',
      },
    },
  },
  args: {
    state: 'default',
    value: '',
    placeholder: 'Search...',
    label: 'Search',
    onSearch: fn(),
  },
  argTypes: {
    state: {
      control: 'inline-radio',
      options: ['default', 'focused', 'disabled'],
      description: 'default is resting. focused pins the focus ring. disabled blocks typing and the button.',
    },
    value: { control: 'text' },
    placeholder: { control: 'text' },
    label: {
      control: 'text',
      description: 'Accessible name for the field.',
    },
  },
})

export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const field = canvas.getByRole('textbox', { name: 'Search' })
    await expect(field).toHaveAttribute('placeholder', 'Search...')
    await userEvent.type(field, 'Filter')
    await expect(field).toHaveValue('Filter')
    const button = canvas.getByRole('button', { name: 'Search' })
    await userEvent.click(button)
    await expect(args.onSearch).toHaveBeenCalledWith('Filter')
    await userEvent.clear(field)
    field.blur()
    button.blur()
  },
})
