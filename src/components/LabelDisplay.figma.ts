// url=https://www.figma.com/design/Beu9s4UVKSJPjSfoGO0g6E/Workflow-Design-System?node-id=39-779
// source=src/components/LabelDisplay.vue
// component=LabelDisplay
import figma from 'figma'

const instance = figma.selectedInstance

const label = instance.findText('Label display').textContent
const value = instance.findText('Value').textContent

export default {
  example: figma.code`
    <LabelDisplay label="${label}" value="${value}" required />
  `,
  imports: ['import LabelDisplay from "./LabelDisplay.vue"'],
  id: 'label-display',
  metadata: { nestable: true },
}
