import type { Plugin } from 'vue'
import * as components from './components'
import { vInfiniteScroll } from './directives'

export default {
  install(app) {
    Object.entries(components).forEach(([name, component]) => {
      app.component(name, component)
    })
    app.directive('infinite-scroll', vInfiniteScroll)
  },
} satisfies Plugin<unknown[]>
