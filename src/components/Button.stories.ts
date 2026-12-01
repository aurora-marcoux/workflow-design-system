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
    iconName: 'information-outline',
    state: 'active',
    onClick: fn(),
  },
  argTypes: {
    label: { control: 'text' },
    variant: { control: 'inline-radio', options: ['primary', 'secondary'] },
    size: { control: 'inline-radio', options: ['small', 'medium', 'large'] },
    icon: { control: 'inline-radio', options: ['none', 'leading', 'trailing'] },
    iconName: {
      control: 'text',
      description:
        'Any Material Design Icons name, without the mdi- prefix. For example information-outline, check, or arrow-right. The full list is at https://pictogrammers.com/library/mdi/',
    },
    state: {
      control: 'inline-radio',
      options: ['active', 'hover', 'focus', 'disabled'],
      description:
        'Active is the resting button. Hover, focus, and disabled pin those designs so they can be reviewed without the pointer. A real hover or keyboard focus still applies while the state is Active.',
    },
  },
})

export const Primary = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: 'Button Label' })
    await userEvent.click(button)
    await expect(args.onClick).toHaveBeenCalled()
  },
})

export const Secondary = meta.story({
  args: { variant: 'secondary' },
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: 'Button Label' })
    await userEvent.click(button)
    await expect(args.onClick).toHaveBeenCalled()
  },
})
