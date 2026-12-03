// url=https://www.figma.com/design/Beu9s4UVKSJPjSfoGO0g6E/Workflow-Design-System?node-id=39-3833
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
  filled: 'default',
  error: 'error',
  disabled: 'disabled',
  disabledfilled: 'disabled',
})
const state = mode === 'filled' ? 'default' : mode
const value = mode === 'filled' || mode === 'disabledfilled' ? '(123) 456-7890' : ''

export default {
  example: figma.code`
    <TextField
      variant="phone"
      state="${state}"
      value="${value}"
      :show-label="${showLabel}"
      label="Label"
      required
    />
  `,
  imports: ['import TextField from "./TextField.vue"'],
  id: 'text-field-phone',
  metadata: { nestable: true },
}
