import type { App } from 'vue'
import { BasicTable } from './Table'
import { BasicForm } from './Form'
import { BasicModal } from './Modal'
import { IconFont } from './Icon'
import { BasicUpload } from './Upload'
import { BasicButton } from './Button'
import { BasicCard } from './Card'
import { BasicDescription } from './Description'

const components = [
  BasicTable,
  BasicForm,
  BasicModal,
  IconFont,
  BasicUpload,
  BasicButton,
  BasicCard,
  BasicDescription
]

export function setupComponents(app: App) {
  components.forEach((component) => {
    if (component.name) {
      app.component(component.name, component)
    }
  })
}

export {
  BasicTable,
  BasicForm,
  BasicModal,
  IconFont,
  BasicUpload,
  BasicButton,
  BasicCard,
  BasicDescription
}

export default {
  install: setupComponents
}
