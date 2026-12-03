// url=https://www.figma.com/design/Beu9s4UVKSJPjSfoGO0g6E/Workflow-Design-System?node-id=67-674
// source=src/components/CheckboxGroup.vue
// component=CheckboxGroup
import figma from 'figma'

const instance = figma.selectedInstance

const label = instance.findText('Label display').textContent

export default {
  example: figma.code`
    <CheckboxGroup label="${label}" required />
  `,
  imports: ['import CheckboxGroup from "./CheckboxGroup.vue"'],
  id: 'checkbox-group',
  metadata: { nestable: true },
}
