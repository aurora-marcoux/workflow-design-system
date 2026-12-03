// url=https://www.figma.com/design/Beu9s4UVKSJPjSfoGO0g6E/Workflow-Design-System?node-id=587-207
// source=src/components/Modal.vue
// component=Modal
import figma from 'figma'

const instance = figma.selectedInstance

const title = instance.findText('Modal Title').textContent
const description = instance.findText('Description of modal...').textContent

export default {
  example: figma.code`
    <Modal title="${title}" description="${description}" />
  `,
  imports: ['import Modal from "./Modal.vue"'],
  id: 'modal',
  metadata: { nestable: true },
}
