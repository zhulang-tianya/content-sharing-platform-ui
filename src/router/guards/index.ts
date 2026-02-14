import type { Router } from 'vue-router'
import { useUserStoreWithOut } from '@/stores/modules/user'
import { getToken } from '@/utils/auth'

const WHITE_LIST = ['/login', '/register', '/403', '/404', '/500']

export function setupRouterGuard(router: Router) {
  router.beforeEach(async (to, _from, next) => {
    const token = getToken()
    const userStore = useUserStoreWithOut()

    if (to.meta?.ignoreAuth) {
      next()
      return
    }

    if (token) {
      if (to.path === '/login') {
        next({ path: '/admin/dashboard' })
      } else {
        if (userStore.getUserInfo) {
          next()
        } else {
          try {
            await userStore.fetchUserInfo()
            next({ ...to, replace: true })
          } catch (error) {
            userStore.logout()
            next({ path: '/login', query: { redirect: to.fullPath } })
          }
        }
      }
    } else {
      if (WHITE_LIST.includes(to.path)) {
        next()
      } else {
        next({ path: '/login', query: { redirect: to.fullPath } })
      }
    }
  })

  router.afterEach((to) => {
    const title = to.meta?.title
    if (title) {
      document.title = `${title} - 企业级管理系统`
    }
  })
}

export default setupRouterGuard
