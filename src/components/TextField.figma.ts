// url=https://www.figma.com/design/Beu9s4UVKSJPjSfoGO0g6E/Workflow-Design-System?node-id=39-818
// source=src/components/TextField.vue
// component=TextField
import figma from 'figma'

const instance = figma.selectedInstance

const showLabel = instance.getEnum('label', {
  true: 'true',
  false: 'false',
})
const mode = instance.getEnum('state', {
  default: 'default',
  focused: 'focused',
  error: 'error',
  disabled: 'disabled',
  disabledfilled: 'disabled',
  filled: 'default',
  'type-ahead': 'typeAhead',
})
const variant = mode === 'typeAhead' ? 'typeAhead' : 'default'
const state = mode === 'typeAhead' ? 'default' : mode

export default {
  example: figma.code`
    <TextField
      variant="${variant}"
      state="${state}"
      :show-label="${showLabel}"
      label="Label display"
      required
    />
  `,
  imports: ['import TextField from "./TextField.vue"'],
  id: 'text-field',
  metadata: { nestable: true },
}
