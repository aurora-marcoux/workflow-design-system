// url=https://www.figma.com/design/Beu9s4UVKSJPjSfoGO0g6E/Workflow-Design-System?node-id=629-9
// source=src/components/Logo.vue
// component=Logo
import figma from 'figma'

const instance = figma.selectedInstance

const brand = instance.getEnum('brand-type', {
  ACME: 'acme',
  AM: 'am',
  cinch: 'cinch',
  fidelity: 'fidelity',
  'old republic': 'old-republic',
  '3E': 'daikin',
})

export default {
  example: figma.code`
    <Logo brand="${brand}" />
  `,
  imports: ['import Logo from "./Logo.vue"'],
  id: 'logo',
  metadata: { nestable: true },
}
