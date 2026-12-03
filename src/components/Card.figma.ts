// url=https://www.figma.com/design/Beu9s4UVKSJPjSfoGO0g6E/Workflow-Design-System?node-id=255-183
// source=src/components/Card.vue
// component=Card
import figma from 'figma'

const instance = figma.selectedInstance

const showTitle = instance.getBoolean('title')
const title = showTitle ? instance.findText('My system').textContent : 'My system'

export default {
  example: figma.code`
    <Card :show-title="${showTitle}" title="${title}" />
  `,
  imports: ['import Card from "./Card.vue"'],
  id: 'card',
  metadata: { nestable: true },
}
