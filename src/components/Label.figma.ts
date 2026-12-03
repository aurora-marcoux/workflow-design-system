// url=https://www.figma.com/design/Beu9s4UVKSJPjSfoGO0g6E/Workflow-Design-System?node-id=39-773
// source=src/components/Label.vue
// component=Label
import figma from 'figma'

const instance = figma.selectedInstance

const label = instance.findText('Label display').textContent
const required = instance.getBoolean('Required?')
const support = instance.getBoolean('support-text')

export default {
  example: figma.code`
    <Label
      label="${label}"
      :required="${required}"
      :support="${support}"
      support-label="Support text here"
    />
  `,
  imports: ['import Label from "./Label.vue"'],
  id: 'label',
  metadata: { nestable: true },
}
