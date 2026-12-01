// url=https://www.figma.com/design/Beu9s4UVKSJPjSfoGO0g6E/Workflow-Design-System?node-id=39-818
// source=src/components/TextField.vue
// component=TextField
import figma from 'figma'

const instance = figma.selectedInstance

const showLabel = instance.getEnum('label', {
  true: 'true',
  false: 'false',
})
const state = instance.getEnum('state', {
  default: 'default',
  focused: 'focused',
  error: 'error',
  disabled: 'disabled',
  disabledfilled: 'disabled-filled',
  filled: 'filled',
  'type-ahead': 'type-ahead',
})

export default {
  example: figma.code`
    <TextField
      :show-label="${showLabel}"
      state="${state}"
      label="Label display"
      required
    />
  `,
  imports: ['import TextField from "./TextField.vue"'],
  id: 'text-field',
  metadata: { nestable: true },
}
