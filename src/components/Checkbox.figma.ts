// url=https://www.figma.com/design/Beu9s4UVKSJPjSfoGO0g6E/Workflow-Design-System?node-id=67-584
// source=src/components/Checkbox.vue
// component=Checkbox
import figma from 'figma'

const instance = figma.selectedInstance

const checked = instance.getBoolean('checked?')
const enabled = instance.getBoolean('enabled?')
const mobile = instance.getBoolean('mobile?')
const variant = mobile ? 'mobile' : 'default'
const state = enabled ? 'default' : 'disabled'

export default {
  example: figma.code`
    <Checkbox
      variant="${variant}"
      :checked="${checked}"
      state="${state}"
      :show-label="false"
    />
  `,
  imports: ['import Checkbox from "./Checkbox.vue"'],
  id: 'checkbox',
  metadata: { nestable: true },
}
