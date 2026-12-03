import preview from '../../.storybook/preview'
import { expect } from 'storybook/test'

import SectionButton from './SectionButton.vue'

const meta = preview.meta({
  component: SectionButton,
  tags: ['autodocs'],
  parameters: {
    controls: { sort: 'none' },
    docs: {
      description: {
        component:
          'A section button. Clicking it selects and clears the choice. Hovering draws the darker border. Selected uses the lighter border and the colored label. An image sits above the label when image is on, and supporting text sits under the label.',
      },
    },
  },
  args: {
    image: false,
    src: '',
    state: 'default',
    supportingText: true,
    label: 'Section Button Label',
    supportingLabel: 'Supporting text',
  },
  argTypes: {
    image: {
      control: 'boolean',
      description: 'Shows the image above the label.',
    },
    src: {
      control: 'text',
      description: 'The image. Shown when image is on.',
      if: { arg: 'image', truthy: true },
    },
    state: {
      control: 'inline-radio',
      options: ['default', 'selected', 'disabled'],
      description:
        'default is resting. selected draws the action border and label. disabled blocks the button. Clicking toggles default and selected.',
    },
    supportingText: {
      control: 'boolean',
      description: 'Shows the line under the label.',
    },
    label: {
      control: 'text',
      description: 'The button label.',
    },
    supportingLabel: {
      control: 'text',
      description: 'Copy under the label. Shown when supporting text is on.',
      if: { arg: 'supportingText', truthy: true },
    },
  },
})

export const Default = meta.story({
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: /Section Button Label/ })
    await expect(button).toHaveAttribute('aria-pressed', 'false')
    await expect(canvas.getByText('Supporting text')).toBeVisible()
    await userEvent.click(button)
    await expect(button).toHaveAttribute('aria-pressed', 'true')
    await userEvent.click(button)
    await expect(button).toHaveAttribute('aria-pressed', 'false')
    button.blur()
  },
})
