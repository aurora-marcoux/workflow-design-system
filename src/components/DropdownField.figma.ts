// url=https://www.figma.com/design/Beu9s4UVKSJPjSfoGO0g6E/Workflow-Design-System?node-id=245-227
// source=src/components/Dropdown.vue
// component=Dropdown
import figma from 'figma'

const instance = figma.selectedInstance

const mode = instance.getEnum('state', {
  default: 'default',
  opened: 'opened',
  selected: 'selected',
})
const disabled = instance.getBoolean('disabled?')
const state = disabled ? 'disabled' : mode === 'opened' ? 'opened' : 'default'
const value = mode === 'selected' ? 'Selected Value' : ''

export default {
  example: figma.code`
    <Dropdown
      state="${state}"
      value="${value}"
      :show-label="false"
      label="Label display"
    />
  `,
  imports: ['import Dropdown from "./Dropdown.vue"'],
  id: 'dropdown-field',
  metadata: { nestable: true },
}
