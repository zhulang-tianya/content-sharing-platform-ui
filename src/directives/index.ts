import type { App } from 'vue'
import permission from './permission'
import loading from './loading'
import clickOutside from './clickOutside'

export function setupDirectives(app: App) {
  app.directive('permission', permission)
  app.directive('loading', loading)
  app.directive('click-outside', clickOutside)
}

export { permission, loading, clickOutside }

export default setupDirectives
