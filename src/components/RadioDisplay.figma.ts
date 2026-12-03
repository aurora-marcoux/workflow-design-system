// url=https://www.figma.com/design/Beu9s4UVKSJPjSfoGO0g6E/Workflow-Design-System?node-id=67-872
// source=src/components/Radio.vue
// component=Radio
import figma from 'figma'

const instance = figma.selectedInstance

const mobile = instance.getBoolean('mobile?')
const variant = mobile ? 'mobile' : 'default'
const label = instance.findText('Text').textContent

export default {
  example: figma.code`
    <Radio variant="${variant}" label="${label}" />
  `,
  imports: ['import Radio from "./Radio.vue"'],
  id: 'radio-display',
  metadata: { nestable: true },
}
