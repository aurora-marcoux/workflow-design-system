// url=https://www.figma.com/design/Beu9s4UVKSJPjSfoGO0g6E/Workflow-Design-System?node-id=32-2615
// source=src/components/Button.vue
// component=Button
import figma from 'figma'

const instance = figma.selectedInstance

const label = instance.findText('Button Label').textContent
const variant = instance.getEnum('variant', {
  primary: 'primary',
  secondary: 'secondary',
})
const size = instance.getEnum('size', {
  large: 'large',
  medium: 'medium',
  small: 'small',
})
const icon = instance.getEnum('icon', {
  'no-icon': 'none',
  'leading-icon': 'leading',
  'trailing-icon': 'trailing',
})
const state = instance.getEnum('state', {
  default: 'default',
  hover: 'hover',
  disabled: 'disabled',
})

export default {
  example: figma.code`
    <Button
      variant="${variant}"
      size="${size}"
      icon="${icon}"
      state="${state}"
      label="${label}"
    />
  `,
  imports: ['import Button from "./Button.vue"'],
  id: 'button',
  metadata: { nestable: true },
}
