import preview from '../../.storybook/preview'
import { expect } from 'storybook/test'

import Toast from './Toast.vue'

const meta = preview.meta({
  component: Toast,
  tags: ['autodocs'],
  parameters: {
    controls: { sort: 'none' },
  },
  args: {
    variant: 'success',
    message: '',
  },
  argTypes: {
    variant: {
      control: 'inline-radio',
      options: ['success', 'error', 'info'],
      description: 'success, error, or info. Each sets the border and the icon.',
    },
    message: {
      control: 'text',
      description: 'Message in the toast. Leave it empty to use the variant default.',
    },
  },
})

export const Success = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('status')).toHaveTextContent('Success Message')
  },
})

export const ErrorState = meta.story({
  name: 'Error',
  args: { variant: 'error' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('alert')).toHaveTextContent('Error Message')
  },
})

export const Info = meta.story({
  args: { variant: 'info' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('status')).toHaveTextContent('Info Message')
  },
})
