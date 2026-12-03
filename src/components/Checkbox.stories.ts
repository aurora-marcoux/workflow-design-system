import preview from '../../.storybook/preview'
import { expect, fn } from 'storybook/test'

import Checkbox from './Checkbox.vue'

const meta = preview.meta({
  component: Checkbox,
  tags: ['autodocs'],
  parameters: {
    controls: { sort: 'none' },
    docs: {
      description: {
        component:
          'A checkbox. Default is a 20px box. Mobile is a 48px target around a 24px box. Checked fills the box, disabled grays it out, and focused pins the focus ring. The label can be hidden.',
      },
    },
  },
  args: {
    variant: 'default',
    checked: false,
    state: 'default',
    showLabel: true,
    label: 'Text',
    onChange: fn(),
  },
  argTypes: {
    variant: {
      control: 'inline-radio',
      options: ['default', 'mobile'],
      description: 'Default is the 20px box. Mobile is a 48px target around a 24px box.',
    },
    checked: {
      control: 'boolean',
      description: 'Whether the box is checked. Clicking the checkbox toggles it, unless it is disabled.',
    },
    state: {
      control: 'inline-radio',
      options: ['default', 'disabled', 'focused'],
      description:
        'Default is the resting box. Disabled grays it out and blocks changes. Focused pins the focus ring so it can be reviewed without the keyboard. A real keyboard focus still shows the ring while the state is default.',
    },
    showLabel: {
      control: 'boolean',
      description: 'Shows the label beside the box. The label stays the accessible name when this is off.',
    },
    label: {
      control: 'text',
      description: 'The label beside the box.',
      if: { arg: 'showLabel', truthy: true },
    },
  },
})

export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const box = canvas.getByRole('checkbox', { name: 'Text' })
    await expect(box).not.toBeChecked()
    await expect(canvas.getByText('Text')).toBeVisible()
    await userEvent.click(box)
    await expect(box).toBeChecked()
    await expect(args.onChange).toHaveBeenCalled()
    await userEvent.click(box)
    await expect(box).not.toBeChecked()
    box.blur()
  },
})
