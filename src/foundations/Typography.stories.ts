import preview from '../../.storybook/preview'

const styles = [
  {
    text: 'Heading 1',
    className: 'wf-h1',
    vars: [
      '--font-size-heading-h1',
      '--line-height-heading-h1',
      '--font-weight-semibold',
      '--letter-spacing-heading',
      '--font-family-heading',
      '--color-text-headings',
    ],
  },
  {
    text: 'Heading 2',
    className: 'wf-h2',
    vars: [
      '--font-size-heading-h2',
      '--line-height-heading-h2',
      '--font-weight-semibold',
      '--letter-spacing-heading',
      '--font-family-heading',
      '--color-text-headings',
    ],
  },
  {
    text: 'Heading 3',
    className: 'wf-h3',
    vars: [
      '--font-size-heading-h3',
      '--line-height-heading-h3',
      '--font-weight-semibold',
      '--letter-spacing-heading',
      '--font-family-heading',
      '--color-text-headings',
    ],
  },
  {
    text: 'Heading 4',
    className: 'wf-h4',
    vars: [
      '--font-size-heading-h4',
      '--line-height-heading-h4',
      '--font-weight-semibold',
      '--letter-spacing-heading',
      '--font-family-heading',
      '--color-text-headings',
    ],
  },
  {
    text: 'Heading 5',
    className: 'wf-h5',
    vars: [
      '--font-size-heading-h5',
      '--line-height-heading-h5',
      '--font-weight-semibold',
      '--letter-spacing-heading',
      '--font-family-heading',
      '--color-text-headings',
    ],
  },
  {
    text: 'Heading 6',
    className: 'wf-h6',
    vars: [
      '--font-size-heading-h6',
      '--line-height-heading-h6',
      '--font-weight-semibold',
      '--letter-spacing-heading',
      '--font-family-heading',
      '--color-text-headings',
    ],
  },
  {
    text: 'Large body. The size used inside fields.',
    className: 'wf-body-lg',
    vars: [
      '--font-size-body-lg',
      '--line-height-body-lg',
      '--font-weight-regular',
      '--letter-spacing-body',
      '--font-family-body',
      '--color-text-body-primary',
    ],
  },
  {
    text: 'Medium body. The default reading size.',
    className: 'wf-body-md',
    vars: [
      '--font-size-body-md',
      '--line-height-body-md',
      '--font-weight-regular',
      '--letter-spacing-body',
      '--font-family-body',
      '--color-text-body-primary',
    ],
  },
  {
    text: 'Small secondary text for captions and helper copy.',
    className: 'wf-body-sm wf-body-secondary',
    vars: [
      '--font-size-body-sm',
      '--line-height-body-sm',
      '--font-weight-regular',
      '--letter-spacing-body',
      '--font-family-body',
      '--color-text-body-secondary',
    ],
  },
  {
    text: 'Medium bold.',
    className: 'wf-body-md wf-bold',
    vars: ['--font-weight-bold', '--font-size-body-md', '--line-height-body-md'],
  },
  {
    text: 'Medium italic.',
    className: 'wf-body-md wf-italic',
    vars: ['--font-size-body-md', '--line-height-body-md', '--font-family-body'],
  },
]

const meta = preview.meta({
  parameters: { layout: 'padded' },
})

export const Ramp = meta.story({
  render: () => ({
    setup() {
      return { styles }
    },
    template: `
      <div style="display:grid; gap:28px; max-width:760px;">
        <p class="wf-body-md wf-body-secondary">Each sample lists the variables that define it. Color variables follow the brand toolbar.</p>
        <section v-for="style in styles" :key="style.text">
          <p :class="style.className" style="margin:0;">{{ style.text }}</p>
          <div style="display:flex; flex-wrap:wrap; gap:4px 12px; margin-top:4px;">
            <span v-for="name in style.vars" :key="style.text + name" class="wf-token" style="margin-top:0;">{{ name }}</span>
          </div>
        </section>
      </div>
    `,
  }),
})
