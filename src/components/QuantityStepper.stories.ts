import preview from '../../.storybook/preview'
import { expect, fn } from 'storybook/test'

import QuantityStepper from './QuantityStepper.vue'

const meta = preview.meta({
  component: QuantityStepper,
  tags: ['autodocs'],
  parameters: {
    controls: { sort: 'none' },
    docs: {
      description: {
        component:
          'A quantity stepper. Decrease rests while the count is zero. Increase raises the count. Disabled blocks both buttons. A count above zero keeps its color.',
      },
    },
  },
  args: {
    value: 0,
    disabled: false,
    'onUpdate:value': fn(),
  },
  argTypes: {
    value: {
      control: 'number',
      description: 'The count. Zero rests the decrease button.',
    },
    disabled: {
      control: 'boolean',
      description: 'Blocks both buttons.',
    },
  },
})

export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const group = canvas.getByRole('group', { name: 'Quantity' })
    const decrease = canvas.getByRole('button', { name: 'Decrease' })
    const increase = canvas.getByRole('button', { name: 'Increase' })
    await expect(group).toHaveTextContent('0')
    await expect(decrease).toBeDisabled()
    await userEvent.click(increase)
    await expect(group).toHaveTextContent('1')
    await expect(decrease).toBeEnabled()
    await expect(args['onUpdate:value']).toHaveBeenCalled()
    await userEvent.click(decrease)
    await expect(group).toHaveTextContent('0')
    await expect(decrease).toBeDisabled()
    increase.blur()
  },
})

export const WithValue = meta.story({
  args: { value: 1 },
  play: async ({ canvas, userEvent }) => {
    const group = canvas.getByRole('group', { name: 'Quantity' })
    const decrease = canvas.getByRole('button', { name: 'Decrease' })
    await expect(group).toHaveTextContent('1')
    await expect(decrease).toBeEnabled()
    await userEvent.click(canvas.getByRole('button', { name: 'Increase' }))
    await expect(group).toHaveTextContent('2')
    await userEvent.click(decrease)
    await expect(group).toHaveTextContent('1')
    decrease.blur()
  },
})

export const Disabled = meta.story({
  args: { disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('group', { name: 'Quantity' })).toHaveTextContent('0')
    await expect(canvas.getByRole('button', { name: 'Decrease' })).toBeDisabled()
    await expect(canvas.getByRole('button', { name: 'Increase' })).toBeDisabled()
  },
})

export const DisabledWithValue = meta.story({
  args: { disabled: true, value: 1 },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('group', { name: 'Quantity' })).toHaveTextContent('1')
    await expect(canvas.getByRole('button', { name: 'Decrease' })).toBeDisabled()
    await expect(canvas.getByRole('button', { name: 'Increase' })).toBeDisabled()
  },
})
