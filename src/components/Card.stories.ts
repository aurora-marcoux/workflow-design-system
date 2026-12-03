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
          'A card with a title and a slot for any content. Replace me is the empty slot. Paste HTML, text, or a JSON object into content to replace it.',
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
      description: 'Shows the title row. Turn it off to hide the heading and chevron.',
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
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { name: 'My system' })).toBeVisible()
    const marker = canvas.getByText('Replace me')
    await expect(marker).toBeVisible()
    await expect(marker).toHaveStyle({ backgroundColor: 'rgb(255, 212, 250)' })
  },
})
