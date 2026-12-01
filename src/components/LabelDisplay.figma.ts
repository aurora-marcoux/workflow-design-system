// url=https://www.figma.com/design/Beu9s4UVKSJPjSfoGO0g6E/Workflow-Design-System?node-id=39-773
// source=src/components/LabelDisplay.vue
// component=LabelDisplay
import figma from 'figma'

const instance = figma.selectedInstance

const label = instance.findText('Label display').textContent
const required = instance.getBoolean('Required?')
const support = instance.getBoolean('support-text')

export default {
  example: figma.code`
    <LabelDisplay
      label="${label}"
      :required="${required}"
      :support="${support}"
      support-label="Support text here"
    />
  `,
  imports: ['import LabelDisplay from "./LabelDisplay.vue"'],
  id: 'label-display',
  metadata: { nestable: true },
}
