import { nextTick } from 'vue'
import preview from '../../.storybook/preview'
import { expect, fn } from 'storybook/test'

import Radio from './Radio.vue'

const meta = preview.meta({
  component: Radio,
  tags: ['autodocs'],
  parameters: {
    controls: { sort: 'none' },
    docs: {
      description: {
        component:
          'A radio button. Default is a 20px circle. Mobile is a 48px target around a 28px circle. Selected fills the center with the same color as the ring. Disabled uses the lighter color, and focused pins the focus ring. The label can be hidden.',
      },
    },
  },
  args: {
    variant: 'default',
    selected: false,
    state: 'default',
    showLabel: true,
    label: 'Text',
    onChange: fn(),
  },
  argTypes: {
    variant: {
      control: 'inline-radio',
      options: ['default', 'mobile'],
      description: 'Default is the 20px circle. Mobile is a 48px target around a 28px circle.',
    },
    selected: {
      control: 'boolean',
      description: 'Whether this radio is selected. Clicking it selects it, unless it is disabled.',
    },
    state: {
      control: 'inline-radio',
      options: ['default', 'disabled', 'focused'],
      description:
        'Default is the resting circle. Disabled blocks changes. Focused pins the focus ring so it can be reviewed without the keyboard. A real keyboard focus still shows the ring while the state is default.',
    },
    showLabel: {
      control: 'boolean',
      description: 'Shows the label beside the circle. The label stays the accessible name when this is off.',
    },
    label: {
      control: 'text',
      description: 'The label beside the circle.',
      if: { arg: 'showLabel', truthy: true },
    },
    name: { control: false, table: { disable: true } },
  },
})

export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const radio = canvas.getByRole('radio', { name: 'Text' })
    await expect(radio).not.toBeChecked()
    await expect(canvas.getByText('Text')).toBeVisible()
    await userEvent.click(radio)
    await expect(radio).toBeChecked()
    await expect(args.onChange).toHaveBeenCalled()
    radio.dispatchEvent(new Event('wf-restore', { bubbles: true }))
    await nextTick()
    await expect(radio).not.toBeChecked()
    radio.blur()
  },
})
