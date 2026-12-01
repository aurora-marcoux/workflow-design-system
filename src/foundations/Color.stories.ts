import preview from '../../.storybook/preview'
import { brands } from '../modes'

const groups = [
  { title: 'Primary', prefix: 'primary' },
  { title: 'Secondary', prefix: 'secondary' },
  { title: 'Neutral', prefix: 'neutral' },
  { title: 'Success', prefix: 'success' },
  { title: 'Warning', prefix: 'warning' },
  { title: 'Error', prefix: 'error' },
  { title: 'Info', prefix: 'info' },
]

const mapped = [
  'surface-page',
  'surface-primary',
  'surface-secondary',
  'surface-current',
  'surface-hover',
  'surface-disabled',
  'text-headings',
  'text-body-primary',
  'text-body-secondary',
  'text-action',
  'text-action-hover',
  'text-disabled',
  'text-error',
  'text-success',
  'text-warning',
  'border-action',
  'border-focus',
  'border-hover',
  'border-primary',
  'border-disabled',
  'icons-primary',
  'icons-disabled',
]

const steps = [100, 200, 300, 400, 500, 600, 700, 800, 900]

const meta = preview.meta({
  parameters: { layout: 'fullscreen' },
})

export const Scales = meta.story({
  render: () => ({
    setup() {
      return { groups, steps, mapped }
    },
    template: `
      <div style="display:grid; gap:32px; padding:24px;">
        <section>
          <h2 class="wf-h5">Semantic color</h2>
          <p class="wf-body-md wf-body-secondary">Each swatch is labeled with its variable. Change Brand in the toolbar to switch the mode.</p>
        </section>
        <section v-for="group in groups" :key="group.title">
          <h3 class="wf-h6">{{ group.title }}</h3>
          <div style="display:flex; gap:12px; flex-wrap:wrap; margin-top:12px;">
            <div v-for="step in steps" :key="step" style="width:168px;">
              <div :style="{ background: 'var(--color-' + group.prefix + '-' + step + ')', height: '56px', borderRadius: '8px', border: '1px solid var(--color-border-primary)' }"></div>
              <div class="wf-token">--color-{{ group.prefix }}-{{ step }}</div>
            </div>
          </div>
        </section>
        <section>
          <h3 class="wf-h6">Mapped</h3>
          <div style="display:flex; gap:12px; flex-wrap:wrap; margin-top:12px;">
            <div v-for="token in mapped" :key="token" style="width:220px;">
              <div :style="{ background: 'var(--color-' + token + ')', height: '56px', borderRadius: '8px', border: '1px solid var(--color-border-primary)' }"></div>
              <div class="wf-token">--color-{{ token }}</div>
            </div>
          </div>
        </section>
      </div>
    `,
  }),
})

export const AllBrands = meta.story({
  render: () => ({
    setup() {
      return { brands }
    },
    template: `
      <div style="display:grid; gap:12px; padding:24px;">
        <h2 class="wf-h5">Every brand mode</h2>
        <p class="wf-body-md wf-body-secondary">Each row sets data-brand, the same attribute the toolbar writes.</p>
        <div v-for="brand in brands" :key="brand.id" :data-brand="brand.id" style="display:flex; gap:16px; align-items:flex-start; flex-wrap:wrap; padding:12px; border-radius:12px; background:var(--color-surface-page);">
          <div style="width:160px; color:var(--color-text-body-primary);" class="wf-body-md wf-bold">{{ brand.label }}</div>
          <div>
            <div :style="{ width:'120px', height:'48px', borderRadius:'8px', background:'var(--color-primary-500)' }"></div>
            <div class="wf-token">--color-primary-500</div>
          </div>
          <div>
            <div :style="{ width:'120px', height:'48px', borderRadius:'8px', background:'var(--color-secondary-500)' }"></div>
            <div class="wf-token">--color-secondary-500</div>
          </div>
          <div>
            <span class="wf-body-sm" :style="{ color:'var(--color-text-action)' }">Action text</span>
            <div class="wf-token">--color-text-action</div>
          </div>
        </div>
      </div>
    `,
  }),
})
