// url=https://www.figma.com/design/Beu9s4UVKSJPjSfoGO0g6E/Workflow-Design-System?node-id=67-860
// source=src/components/Radio.vue
// component=Radio
import figma from 'figma'

const instance = figma.selectedInstance

const selected = instance.getBoolean('selected?')
const disabled = instance.getBoolean('disabled?')
const mobile = instance.getBoolean('mobile?')
const variant = mobile ? 'mobile' : 'default'
const state = disabled ? 'disabled' : 'default'

export default {
  example: figma.code`
    <Radio
      variant="${variant}"
      :selected="${selected}"
      state="${state}"
      :show-label="false"
    />
  `,
  imports: ['import Radio from "./Radio.vue"'],
  id: 'radio',
  metadata: { nestable: true },
}
