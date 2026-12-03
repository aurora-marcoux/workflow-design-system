// url=https://www.figma.com/design/Beu9s4UVKSJPjSfoGO0g6E/Workflow-Design-System?node-id=629-56
// source=src/components/Header.vue
// component=Header
import figma from 'figma'

const instance = figma.selectedInstance

const device = instance.getEnum('device-type', {
  web: 'web',
  tablet: 'tablet',
  mobile: 'mobile',
})

export default {
  example: figma.code`
    <Header device="${device}" />
  `,
  imports: ['import Header from "./Header.vue"'],
  id: 'header',
  metadata: { nestable: true },
}
