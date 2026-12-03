// url=https://www.figma.com/design/Beu9s4UVKSJPjSfoGO0g6E/Workflow-Design-System?node-id=47-422
// source=src/components/SymbolTextField.vue
// component=SymbolTextField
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
const state =
  mode === 'disabledfilled' || mode === 'disabled'
    ? 'disabled'
    : mode === 'filled'
      ? 'default'
      : mode
const value = mode === 'filled' || mode === 'disabledfilled' ? '1,000.00' : ''

export default {
  example: figma.code`
    <SymbolTextField
      variant="currency"
      state="${state}"
      value="${value}"
      :show-label="${showLabel}"
      label="Label"
      required
    />
  `,
  imports: ['import SymbolTextField from "./SymbolTextField.vue"'],
  id: 'symbol-text-field',
  metadata: { nestable: true },
}
