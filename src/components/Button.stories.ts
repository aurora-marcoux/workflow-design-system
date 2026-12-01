import preview from '../../.storybook/preview'
import { expect, fn } from 'storybook/test'

import Button from './Button.vue'

const meta = preview.meta({
  component: Button,
  tags: ['autodocs'],
  args: {
    label: 'Button Label',
    variant: 'primary',
    size: 'large',
    icon: 'leading',
    state: 'default',
    disabled: false,
    onClick: fn(),
  },
  argTypes: {
    label: { control: 'text' },
    variant: { control: 'inline-radio', options: ['primary', 'secondary'] },
    size: { control: 'inline-radio', options: ['small', 'medium', 'large'] },
    icon: { control: 'inline-radio', options: ['none', 'leading', 'trailing'] },
    state: {
      control: 'inline-radio',
      options: ['default', 'hover', 'disabled'],
      description:
        'Pins the Figma state so it can be reviewed without hovering. The pointer still applies hover, and the disabled prop disables the button too.',
    },
    disabled: { control: 'boolean' },
  },
})

export const Primary = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: 'Button Label' })
    await userEvent.click(button)
    await expect(args.onClick).toHaveBeenCalled()
  },
})

export const Disabled = meta.story({
  args: { state: 'disabled' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Button Label' })).toBeDisabled()
  },
})
