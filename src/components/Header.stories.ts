import preview from '../../.storybook/preview'
import { expect } from 'storybook/test'

import Header from './Header.vue'

const meta = preview.meta({
  component: Header,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    pageBackground: false,
    controls: { sort: 'none' },
    docs: {
      description: {
        component:
          'A header. Web is 72px tall with wide padding. Tablet and mobile are 64px tall with tighter padding. The logo follows the Brand toolbar.',
      },
    },
  },
  args: {
    device: 'web',
  },
  argTypes: {
    device: {
      control: 'inline-radio',
      options: ['web', 'tablet', 'mobile'],
      description: 'Web is 72px tall with wide padding. Tablet and mobile are 64px tall with tighter padding.',
    },
  },
})

export const Web = meta.story({
  play: async ({ canvas }) => {
    const header = canvas.getByRole('banner')
    await expect(header).toHaveAttribute('data-device', 'web')
    await expect(header).toHaveStyle({ height: '72px' })
    await expect(canvas.getByRole('img', { name: 'GreenTech' })).toBeVisible()
  },
})

export const Tablet = meta.story({
  args: { device: 'tablet' },
  play: async ({ canvas }) => {
    const header = canvas.getByRole('banner')
    await expect(header).toHaveAttribute('data-device', 'tablet')
    await expect(header).toHaveStyle({ height: '64px' })
    await expect(canvas.getByRole('img', { name: 'GreenTech' })).toBeVisible()
  },
})

export const Mobile = meta.story({
  args: { device: 'mobile' },
  play: async ({ canvas }) => {
    const header = canvas.getByRole('banner')
    await expect(header).toHaveAttribute('data-device', 'mobile')
    await expect(header).toHaveStyle({ height: '64px' })
    await expect(canvas.getByRole('img', { name: 'GreenTech' })).toBeVisible()
  },
})
