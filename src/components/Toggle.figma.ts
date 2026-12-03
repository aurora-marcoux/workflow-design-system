// url=https://www.figma.com/design/Beu9s4UVKSJPjSfoGO0g6E/Workflow-Design-System?node-id=676-61
// source=src/components/Toggle.vue
// component=Toggle
import figma from 'figma'

const instance = figma.selectedInstance

const checked = instance.getEnum('switch', {
  True: 'true',
  False: 'false',
})
const state = instance.getEnum('state', {
  active: 'active',
  hover: 'hover',
  press: 'press',
  focus: 'focus',
})

export default {
  example: figma.code`
    <Toggle :checked="${checked}" state="${state}" :show-label="false" />
  `,
  imports: ['import Toggle from "./Toggle.vue"'],
  id: 'toggle',
  metadata: { nestable: true },
}
