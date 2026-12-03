// url=https://www.figma.com/design/Beu9s4UVKSJPjSfoGO0g6E/Workflow-Design-System?node-id=47-425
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
  filled: 'filled',
  error: 'error',
  disabled: 'disabled',
  disabledfilled: 'disabledfilled',
})
const state = mode === 'filled' ? 'default' : mode === 'disabledfilled' ? 'disabled' : mode
const value = mode === 'filled' || mode === 'disabledfilled' ? '1,000.00' : ''

export default {
  example: figma.code`
    <TextField
      variant="symbol"
      state="${state}"
      value="${value}"
      symbol="$"
      symbol-position="leading"
      :show-label="${showLabel}"
      label="Label display"
      required
    />
  `,
  imports: ['import TextField from "./TextField.vue"'],
  id: 'symbol-text-field',
  metadata: { nestable: true },
}
