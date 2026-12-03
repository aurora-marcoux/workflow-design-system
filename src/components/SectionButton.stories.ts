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
          'A section button. Clicking it selects and clears the choice. The image slot sits above the label, and supporting text sits under it.',
      },
    },
  },
  args: {
    image: false,
    selected: false,
    disabled: false,
    hovered: false,
    supportingText: true,
    label: 'Section Button Label',
    supportingLabel: 'Supporting text',
  },
  argTypes: {
    image: {
      control: 'boolean',
      description: 'Shows the image slot above the label.',
    },
    selected: {
      control: 'boolean',
      description: 'Draws the selected border and label color. Clicking the button toggles this.',
    },
    disabled: {
      control: 'boolean',
      description: 'Blocks the button.',
    },
    hovered: {
      control: 'boolean',
      description: 'Pins the selected hover border. A real hover does the same while the button is selected.',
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
