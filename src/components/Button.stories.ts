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
    variant: { control: 'select', options: ['primary', 'secondary'] },
    size: { control: 'select', options: ['small', 'medium', 'large'] },
    icon: { control: 'select', options: ['none', 'leading', 'trailing'] },
    state: { control: 'select', options: ['default', 'hover', 'disabled'] },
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
})

export const Hover = meta.story({
  args: { state: 'hover' },
})

export const SecondaryHover = meta.story({
  args: { variant: 'secondary', state: 'hover' },
})

export const Disabled = meta.story({
  args: { state: 'disabled' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Button Label' })).toBeDisabled()
  },
})

export const SecondaryDisabled = meta.story({
  args: { variant: 'secondary', state: 'disabled' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Button Label' })).toBeDisabled()
  },
})

export const Medium = meta.story({
  args: { size: 'medium' },
})

export const Small = meta.story({
  args: { size: 'small' },
})

export const NoIcon = meta.story({
  args: { icon: 'none' },
})

export const TrailingIcon = meta.story({
  args: { icon: 'trailing' },
})

export const AllVariants = meta.story({
  render: () => ({
    components: { Button },
    template: `
      <div style="display:grid; gap:16px;">
        <div v-for="variant in ['primary', 'secondary']" :key="variant" style="display:flex; flex-wrap:wrap; gap:12px; align-items:center;">
          <Button
            v-for="item in items"
            :key="variant + item.size + item.icon + item.state"
            :variant="variant"
            :size="item.size"
            :icon="item.icon"
            :state="item.state"
          />
        </div>
      </div>
    `,
    setup() {
      const sizes = ['large', 'medium', 'small']
      const icons = ['leading', 'trailing', 'none']
      const states = ['default', 'hover', 'disabled']
      const items = sizes.flatMap((size) =>
        icons.flatMap((icon) => states.map((state) => ({ size, icon, state }))),
      )
      return { items }
    },
  }),
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole('button').length).toBe(54)
  },
})
