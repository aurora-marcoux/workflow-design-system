import { nextTick } from 'vue'
import preview from '../../.storybook/preview'
import { expect, fn } from 'storybook/test'

import Drawer from './Drawer.vue'

const meta = preview.meta({
  component: Drawer,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    controls: { sort: 'none' },
    docs: {
      description: {
        component:
          'A drawer. Mobile rises from the bottom, with a handle and a centered title. Desktop enters from the right, with the title on the left. Replace me is the empty slot. Paste HTML or text into content to replace it.',
      },
    },
  },
  args: {
    variant: 'mobile',
    open: true,
    title: 'Drawer Title',
    content: 'Replace me',
    onClose: fn(),
  },
  argTypes: {
    variant: {
      control: 'inline-radio',
      options: ['mobile', 'desktop'],
      description: 'Mobile rises from the bottom. Desktop enters from the right.',
    },
    open: {
      control: 'boolean',
      description: 'Shows the drawer. Closing it hides the drawer.',
    },
    title: {
      control: 'text',
      description: 'The heading in the drawer.',
    },
    content: {
      control: 'text',
      description: 'What fills the drawer. Replace me is the empty slot. Paste HTML or plain text to replace it.',
    },
  },
})

export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole('dialog', { name: 'Drawer Title' })
    await expect(dialog).toBeVisible()
    await expect(Math.round(dialog.getBoundingClientRect().height)).toBe(window.innerHeight)
    const marker = canvas.getByText('Replace me')
    await expect(marker).toBeVisible()
    await expect(marker).toHaveStyle({ backgroundColor: 'rgb(255, 212, 250)' })
    await userEvent.click(canvas.getByRole('button', { name: 'Close' }))
    await expect(args.onClose).toHaveBeenCalled()
    await expect(canvas.queryByRole('dialog')).toBeNull()
    dialog.dispatchEvent(new Event('wf-restore', { bubbles: true }))
    await nextTick()
    const restored = canvas.getByRole('dialog', { name: 'Drawer Title' })
    await expect(restored).toBeVisible()
    canvas.getByRole('button', { name: 'Close' }).blur()
  },
})
