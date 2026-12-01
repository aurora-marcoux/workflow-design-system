import preview from '../../.storybook/preview'

const meta = preview.meta({
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
})

export const Ramp = meta.story({
  render: () => ({
    template: `
      <div style="display:grid; gap:20px; max-width:720px;">
        <h1 class="wf-h1">Heading 1</h1>
        <h2 class="wf-h2">Heading 2</h2>
        <h3 class="wf-h3">Heading 3</h3>
        <h4 class="wf-h4">Heading 4</h4>
        <h5 class="wf-h5">Heading 5</h5>
        <h6 class="wf-h6">Heading 6</h6>
        <p class="wf-body-lg">Large body. Inter regular, 16/24, tracking -1.5%.</p>
        <p class="wf-body-md">Medium body. The default reading size for forms and descriptions.</p>
        <p class="wf-body-sm wf-body-secondary">Small secondary text for captions and helper copy.</p>
        <p class="wf-body-md wf-bold">Medium bold.</p>
        <p class="wf-body-md wf-italic">Medium italic.</p>
      </div>
    `,
  }),
})
