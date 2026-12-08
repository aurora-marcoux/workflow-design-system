import preview from '../../.storybook/preview'
import { expect } from 'storybook/test'

import Stepper from './Stepper.vue'

const meta = preview.meta({
  component: Stepper,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    controls: { sort: 'none' },
    docs: {
      description: {
        component:
          'A progress stepper. The current step is present. Steps before it are past, and steps after it are future. First, middle, and last change the chevron. The steps are not clickable.',
      },
    },
  },
  args: {
    count: 5,
    value: 0,
  },
  argTypes: {
    count: {
      control: { type: 'range', min: 1, max: 8, step: 1 },
      description: 'How many steps are in the row.',
    },
    value: {
      control: 'number',
      description: 'Index of the present step. The first step is 0. Steps before it are past, and steps after it are future.',
    },
  },
})

export const Start = meta.story({
  play: async ({ canvas }) => {
    const steps = canvas.getAllByRole('listitem')
    await expect(steps).toHaveLength(5)
    await expect(steps[0]).toHaveTextContent('Label')
    await expect(steps[0]).toHaveAttribute('aria-current', 'step')
    await expect(steps[1]).toHaveAttribute('data-progress', 'future')
    await expect(steps[4]).toHaveAttribute('data-position', 'last')
  },
})

export const Middle = meta.story({
  args: { value: 2 },
  play: async ({ canvas }) => {
    const steps = canvas.getAllByRole('listitem')
    await expect(steps[0]).toHaveAttribute('data-progress', 'past')
    await expect(steps[1]).toHaveAttribute('data-progress', 'past')
    await expect(steps[2]).toHaveAttribute('aria-current', 'step')
    await expect(steps[2]).toHaveAttribute('data-position', 'middle')
    await expect(steps[3]).toHaveAttribute('data-progress', 'future')
    await expect(steps[4]).toHaveAttribute('data-progress', 'future')
  },
})

export const End = meta.story({
  args: { value: 4 },
  play: async ({ canvas }) => {
    const steps = canvas.getAllByRole('listitem')
    await expect(steps[4]).toHaveTextContent('Label')
    await expect(steps[4]).toHaveAttribute('aria-current', 'step')
    await expect(steps[4]).toHaveAttribute('data-position', 'last')
    await expect(steps[3]).toHaveAttribute('data-progress', 'past')
  },
})
