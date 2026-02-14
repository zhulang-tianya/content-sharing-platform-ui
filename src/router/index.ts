import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import { basicRoutes } from './routes'
import dashboardRoute from './routes/modules/dashboard'
import systemRoute from './routes/modules/system'
import contentRoute from './routes/modules/content'
import { setupRouterGuard } from './guards'

const routes: RouteRecordRaw[] = [
  ...basicRoutes,
  dashboardRoute as RouteRecordRaw,
  systemRoute as RouteRecordRaw,
  contentRoute as RouteRecordRaw
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior: () => ({ left: 0, top: 0 })
})

export function setupRouter(app: any) {
  setupRouterGuard(router)
  app.use(router)
}

export default router
