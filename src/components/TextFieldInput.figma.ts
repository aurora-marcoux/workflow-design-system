// url=https://www.figma.com/design/Beu9s4UVKSJPjSfoGO0g6E/Workflow-Design-System?node-id=39-805
// source=src/components/TextField.vue
// component=TextField
import figma from 'figma'

const instance = figma.selectedInstance

const mode = instance.getEnum('state', {
  default: 'default',
  focused: 'focused',
  filled: 'default',
  error: 'error',
  disabled: 'disabled',
  disabledfilled: 'disabled',
  'Type Ahead': 'typeAhead',
  'Type Ahead - Clear': 'typeAhead-success',
  'Type Ahead - Error': 'typeAhead-error',
  'search-empty': 'search',
  'search-value': 'search',
})
const searching = mode === 'search'
const variant = mode.indexOf('typeAhead') === 0 ? 'typeAhead' : 'default'
const state =
  mode === 'typeAhead-success'
    ? 'success'
    : mode === 'typeAhead-error'
      ? 'error'
      : mode === 'typeAhead' || searching
        ? 'default'
        : mode

export default {
  example: searching
    ? figma.code`<Search state="${state}" />`
    : figma.code`
    <TextField variant="${variant}" state="${state}" :show-label="false" label="Label" />
  `,
  imports: [searching ? 'import Search from "./Search.vue"' : 'import TextField from "./TextField.vue"'],
  id: 'text-field-input',
  metadata: { nestable: true },
}
