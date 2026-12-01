import preview from '../../.storybook/preview'
import { expect } from 'storybook/test'

import LabelDisplay from './LabelDisplay.vue'

const meta = preview.meta({
  component: LabelDisplay,
  tags: ['autodocs'],
  args: {
    label: 'Label display',
    required: false,
    support: '',
  },
  argTypes: {
    label: { control: 'text' },
    required: {
      control: 'boolean',
      description: 'Draws the asterisk in error/900. The Figma property is Required?.',
    },
    support: {
      control: 'text',
      description:
        'Optional line under the label, in text/body-secondary. Leave it empty to hide it. The Figma property is support-text.',
    },
    forId: { control: false },
  },
})

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Label display')).toBeVisible()
    await expect(canvas.queryByText('*')).toBeNull()
    await expect(canvas.queryByText('Subtext to')).toBeNull()
  },
})

export const Required = meta.story({
  args: { required: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('*', { selector: '.wf-label__mark', hidden: true })).toBeVisible()
  },
})

export const Support = meta.story({
  args: { support: 'Subtext to' },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Subtext to')).toBeVisible()
    await expect(canvas.queryByText('*')).toBeNull()
  },
})

export const RequiredWithSupport = meta.story({
  args: { required: true, support: 'Subtext to' },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('*', { selector: '.wf-label__mark', hidden: true })).toBeVisible()
    await expect(canvas.getByText('Subtext to')).toBeVisible()
  },
})
