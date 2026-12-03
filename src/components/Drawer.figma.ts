// url=https://www.figma.com/design/Beu9s4UVKSJPjSfoGO0g6E/Workflow-Design-System?node-id=255-810
// source=src/components/Drawer.vue
// component=Drawer
import figma from 'figma'

const instance = figma.selectedInstance

const variant = instance.getEnum('deviceType', {
  'Mobile & Tablet': 'mobile',
  Desktop: 'desktop',
})
const title = instance.findText('Drawer Title').textContent

export default {
  example: figma.code`
    <Drawer variant="${variant}" title="${title}" />
  `,
  imports: ['import Drawer from "./Drawer.vue"'],
  id: 'drawer',
  metadata: { nestable: true },
}
