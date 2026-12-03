import preview from '../../.storybook/preview'
import { expect } from 'storybook/test'

import Card from './Card.vue'

const meta = preview.meta({
  component: Card,
  tags: ['autodocs'],
  parameters: {
    controls: { sort: 'none' },
    docs: {
      description: {
        component:
          'A card with a title and a slot for any content. The title opens and closes the content, and the chevron points up when it is open and down when it is closed. Closing it keeps the card as wide as its content. Replace me is the empty slot. Paste HTML, text, or a JSON object into content to replace it.',
      },
    },
  },
  args: {
    showTitle: true,
    title: 'My system',
    content: 'Replace me',
  },
  argTypes: {
    showTitle: {
      control: 'boolean',
      description:
        'Shows the title row. With a title, that row opens and closes the content. Turn it off to show the content with no heading.',
    },
    title: {
      control: 'text',
      description: 'The heading on the card. Shown when showTitle is on.',
      if: { arg: 'showTitle', truthy: true },
    },
    content: {
      control: 'text',
      description:
        'What fills the card. Replace me is the empty slot. Paste HTML, plain text, or a JSON object to replace it.',
    },
    default: {
      control: false,
      table: { disable: true },
    },
  },
})

export const Default = meta.story({
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'My system' })
    const card = trigger.closest('.wf-card')
    if (!card) throw new Error('Card root is missing')
    await expect(trigger).toHaveAttribute('aria-expanded', 'true')
    const marker = canvas.getByText('Replace me')
    await expect(marker).toBeVisible()
    await expect(marker).toHaveStyle({ backgroundColor: 'rgb(255, 212, 250)' })
    const openWidth = card.getBoundingClientRect().width
    await userEvent.click(trigger)
    await expect(trigger).toHaveAttribute('aria-expanded', 'false')
    await expect(canvas.getByText('Replace me')).not.toBeVisible()
    await expect(card.getBoundingClientRect().width).toBe(openWidth)
    await userEvent.click(trigger)
    await expect(trigger).toHaveAttribute('aria-expanded', 'true')
    await expect(canvas.getByText('Replace me')).toBeVisible()
    trigger.blur()
  },
})
