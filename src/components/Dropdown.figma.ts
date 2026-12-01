// url=https://www.figma.com/design/Beu9s4UVKSJPjSfoGO0g6E/Workflow-Design-System?node-id=245-255
// source=src/components/Dropdown.vue
// component=Dropdown
import figma from 'figma'

const instance = figma.selectedInstance

const showLabel = instance.getEnum('label', {
  true: 'true',
  false: 'false',
})

export default {
  example: figma.code`
    <Dropdown
      :show-label="${showLabel}"
      label="Label display"
      required
    />
  `,
  imports: ['import Dropdown from "./Dropdown.vue"'],
  id: 'dropdown',
  metadata: { nestable: true },
}
