import { createPinia } from 'pinia'
import { piniaPersist } from './plugins/persist'

const pinia = createPinia()

pinia.use(piniaPersist)

export default pinia

export * from './modules'
