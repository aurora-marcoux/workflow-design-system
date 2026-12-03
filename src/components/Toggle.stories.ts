import preview from '../../.storybook/preview'
import { expect, fn } from 'storybook/test'

import Toggle from './Toggle.vue'

const meta = preview.meta({
  component: Toggle,
  tags: ['autodocs'],
  parameters: {
    controls: { sort: 'none' },
    docs: {
      description: {
        component:
          'A switch. Off rests on gray with the thumb at the left. On fills the track and moves the thumb to the right. Hover, press, and focus can be pinned. The label sits to the right and can be hidden.',
      },
    },
  },
  args: {
    checked: false,
    state: 'active',
    showLabel: true,
    label: 'Text',
    onChange: fn(),
  },
  argTypes: {
    checked: {
      control: 'boolean',
      description: 'Whether the switch is on. Clicking it toggles the switch.',
    },
    state: {
      control: 'inline-radio',
      options: ['active', 'hover', 'press', 'focus'],
      description:
        'Active is the resting switch. Hover, press, and focus pin those looks so they can be reviewed without the pointer. A real hover, press, or keyboard focus still shows while the state is active.',
    },
    showLabel: {
      control: 'boolean',
      description: 'Shows the label to the right of the switch. The label stays the accessible name when this is off.',
    },
    label: {
      control: 'text',
      description: 'The label to the right of the switch.',
      if: { arg: 'showLabel', truthy: true },
    },
  },
})

export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const toggle = canvas.getByRole('switch', { name: 'Text' })
    await expect(toggle).not.toBeChecked()
    await expect(canvas.getByText('Text')).toBeVisible()
    await userEvent.click(toggle)
    await expect(toggle).toBeChecked()
    await expect(args.onChange).toHaveBeenCalled()
    await userEvent.click(toggle)
    await expect(toggle).not.toBeChecked()
    toggle.blur()
  },
})
