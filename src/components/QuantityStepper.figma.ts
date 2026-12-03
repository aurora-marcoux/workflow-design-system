// url=https://www.figma.com/design/Beu9s4UVKSJPjSfoGO0g6E/Workflow-Design-System?node-id=564-308
// source=src/components/QuantityStepper.vue
// component=QuantityStepper
import figma from 'figma'

const instance = figma.selectedInstance

const hasValue = instance.getBoolean('value?')
const disabled = instance.getBoolean('disabled?')
const value = hasValue ? '1' : '0'

export default {
  example: figma.code`
    <QuantityStepper :value="${value}" :disabled="${disabled}" />
  `,
  imports: ['import QuantityStepper from "./QuantityStepper.vue"'],
  id: 'quantity-stepper',
  metadata: { nestable: true },
}
