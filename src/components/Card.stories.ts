import preview from '../../.storybook/preview'
import { expect } from 'storybook/test'

import Card from './Card.vue'

const meta = preview.meta({
  component: Card,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: 'A card with a title and a slot for any content.',
      },
    },
  },
  args: {
    title: 'My system',
  },
  argTypes: {
    title: {
      control: 'text',
      description: 'The heading on the card.',
    },
    default: {
      control: false,
      description: 'Content inside the card.',
      table: { disable: true },
    },
  },
  render: (args) => ({
    components: { Card },
    setup: () => ({ args }),
    template: `
      <Card :title="args.title">
        <p class="wf-body-lg" style="margin:0;width:482px">
          Two-stage heat pump on the north side. Filter size 20 by 25.
        </p>
      </Card>
    `,
  }),
})

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { name: 'My system' })).toBeVisible()
    await expect(canvas.getByText('Two-stage heat pump on the north side. Filter size 20 by 25.')).toBeVisible()
  },
})
