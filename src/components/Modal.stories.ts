import { nextTick } from 'vue'
import preview from '../../.storybook/preview'
import { expect, fn } from 'storybook/test'

import Modal from './Modal.vue'

const meta = preview.meta({
  component: Modal,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    controls: { sort: 'none' },
    docs: {
      description: {
        component:
          'A modal. The title sits beside a close button, with a description under it and two actions on the right. Closing it hides the modal.',
      },
    },
  },
  args: {
    open: true,
    title: 'Modal Title',
    description: 'Description of modal...',
    secondaryLabel: 'Button Label',
    primaryLabel: 'Button Label',
    onClose: fn(),
    onCancel: fn(),
    onConfirm: fn(),
  },
  argTypes: {
    open: {
      control: 'boolean',
      description: 'Shows the modal. Closing it hides the modal.',
    },
    title: {
      control: 'text',
      description: 'The heading in the modal.',
    },
    description: {
      control: 'text',
      description: 'The sentence under the title. A slot replaces it.',
    },
    secondaryLabel: {
      control: 'text',
      description: 'Label for the secondary button.',
    },
    primaryLabel: {
      control: 'text',
      description: 'Label for the primary button.',
    },
  },
})

export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole('dialog', { name: 'Modal Title' })
    await expect(dialog).toBeVisible()
    await expect(canvas.getByText('Description of modal...')).toBeVisible()
    await expect(canvas.getAllByRole('button', { name: 'Button Label' })).toHaveLength(2)
    await userEvent.click(canvas.getByRole('button', { name: 'Close' }))
    await expect(args.onClose).toHaveBeenCalled()
    await expect(canvas.queryByRole('dialog')).toBeNull()
    dialog.dispatchEvent(new Event('wf-restore', { bubbles: true }))
    await nextTick()
    const restored = canvas.getByRole('dialog', { name: 'Modal Title' })
    await expect(restored).toBeVisible()
    canvas.getByRole('button', { name: 'Close' }).blur()
  },
})
