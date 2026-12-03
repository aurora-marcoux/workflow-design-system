// url=https://www.figma.com/design/Beu9s4UVKSJPjSfoGO0g6E/Workflow-Design-System?node-id=45-206
// source=src/components/SectionButton.vue
// component=SectionButton
import figma from 'figma'

const instance = figma.selectedInstance

const image = instance.getBoolean('image?')
const selected = instance.getBoolean('selected?')
const disabled = instance.getBoolean('disabled?')
const hovered = instance.getBoolean('hovered?')
const supportingText = instance.getBoolean('Supporting Text')
const label = instance.findText('Section Button Label').textContent

export default {
  example: figma.code`
    <SectionButton
      :image="${image}"
      :selected="${selected}"
      :disabled="${disabled}"
      :hovered="${hovered}"
      :supporting-text="${supportingText}"
      label="${label}"
      supporting-label="Supporting text"
    />
  `,
  imports: ['import SectionButton from "./SectionButton.vue"'],
  id: 'section-button',
  metadata: { nestable: true },
}
