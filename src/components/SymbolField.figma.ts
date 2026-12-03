// url=https://www.figma.com/design/Beu9s4UVKSJPjSfoGO0g6E/Workflow-Design-System?node-id=47-313
// source=src/components/TextField.vue
// component=TextField
import figma from 'figma'

const instance = figma.selectedInstance

const type = instance.getEnum('type', {
  currency: 'currency',
  percentage: 'percentage',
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
const symbol = type === 'percentage' ? '%' : '$'
const position = type === 'percentage' ? 'trailing' : 'leading'

export default {
  example: figma.code`
    <TextField
      variant="symbol"
      state="${state}"
      value="${value}"
      symbol="${symbol}"
      symbol-position="${position}"
      :show-label="false"
      label="Label"
    />
  `,
  imports: ['import TextField from "./TextField.vue"'],
  id: 'symbol-field',
  metadata: { nestable: true },
}
