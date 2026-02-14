import type { AppRouteRecordRaw } from '@/types/router'
import { DefaultLayout } from '@/layouts'

const system: AppRouteRecordRaw = {
  path: '/admin/system',
  name: 'System',
  component: DefaultLayout,
  redirect: '/admin/system/user',
  meta: {
    title: '系统管理',
    icon: 'Setting',
    orderNo: 1
  },
  children: [
    {
      path: 'user',
      name: 'SystemUser',
      component: () => import('@/views/admin/system/UserView.vue'),
      meta: {
        title: '用户管理',
        icon: 'User'
      }
    },
    {
      path: 'role',
      name: 'SystemRole',
      component: () => import('@/views/admin/system/RoleView.vue'),
      meta: {
        title: '角色管理',
        icon: 'UserFilled'
      }
    },
    {
      path: 'menu',
      name: 'SystemMenu',
      component: () => import('@/views/admin/system/MenuView.vue'),
      meta: {
        title: '菜单管理',
        icon: 'Menu'
      }
    },
    {
      path: 'dict',
      name: 'SystemDict',
      component: () => import('@/views/admin/system/DictView.vue'),
      meta: {
        title: '字典管理',
        icon: 'Collection'
      }
    },
    {
      path: 'log',
      name: 'SystemLog',
      component: () => import('@/views/admin/system/LogView.vue'),
      meta: {
        title: '操作日志',
        icon: 'Document'
      }
    }
  ]
}

export default system
