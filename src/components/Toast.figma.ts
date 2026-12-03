// url=https://www.figma.com/design/Beu9s4UVKSJPjSfoGO0g6E/Workflow-Design-System?node-id=66-130
// source=src/components/Toast.vue
// component=Toast
import figma from 'figma'

const instance = figma.selectedInstance

const variant = instance.getEnum('state', {
  success: 'success',
  error: 'error',
  info: 'info',
})

export default {
  example: figma.code`<Toast variant="${variant}" />`,
  imports: ['import Toast from "./Toast.vue"'],
  id: 'toast',
  metadata: { nestable: true },
}
