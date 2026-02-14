import { createApp } from 'vue'
import type { App as AppType } from 'vue'
import App from './App.vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import pinia from './stores'
import { setupRouter } from './router'
import { useStyleStore } from './stores/modules/style'
import './styles/global.scss'

const app: AppType = createApp(App)

for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}

app.use(ElementPlus)
app.use(pinia)
setupRouter(app)

// 初始化风格设置
const styleStore = useStyleStore()
styleStore.initStyle()

app.mount('#app')
