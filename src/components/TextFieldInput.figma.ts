// url=https://www.figma.com/design/Beu9s4UVKSJPjSfoGO0g6E/Workflow-Design-System?node-id=39-805
// source=src/components/TextField.vue
// component=TextField
import figma from 'figma'

const instance = figma.selectedInstance

const state = instance.getEnum('state', {
  default: 'default',
  focused: 'focused',
  filled: 'filled',
  error: 'error',
  disabled: 'disabled',
  disabledfilled: 'disabled-filled',
  'Type Ahead': 'type-ahead',
  'Type Ahead - Clear': 'success',
  'Type Ahead - Error': 'invalid',
  'search-empty': 'search',
  'search-value': 'search',
})

export default {
  example: figma.code`
    <TextField :show-label="false" state="${state}" label="Label display" />
  `,
  imports: ['import TextField from "./TextField.vue"'],
  id: 'text-field-input',
  metadata: { nestable: true },
}
