// url=https://www.figma.com/design/Beu9s4UVKSJPjSfoGO0g6E/Workflow-Design-System?node-id=67-602
// source=src/components/Checkbox.vue
// component=Checkbox
import figma from 'figma'

const instance = figma.selectedInstance

const mobile = instance.getBoolean('mobile?')
const variant = mobile ? 'mobile' : 'default'
const label = instance.findText('Text').textContent

export default {
  example: figma.code`
    <Checkbox variant="${variant}" label="${label}" />
  `,
  imports: ['import Checkbox from "./Checkbox.vue"'],
  id: 'checkbox-display',
  metadata: { nestable: true },
}
