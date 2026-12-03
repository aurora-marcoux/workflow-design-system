// url=https://www.figma.com/design/Beu9s4UVKSJPjSfoGO0g6E/Workflow-Design-System?node-id=67-900
// source=src/components/RadioGroup.vue
// component=RadioGroup
import figma from 'figma'

const instance = figma.selectedInstance

const label = instance.findText('Label display').textContent

export default {
  example: figma.code`
    <RadioGroup label="${label}" required />
  `,
  imports: ['import RadioGroup from "./RadioGroup.vue"'],
  id: 'radio-group',
  metadata: { nestable: true },
}
