import type { AppRouteRecordRaw } from '@/types/router'
import { DefaultLayout } from '@/layouts'

const dashboard: AppRouteRecordRaw = {
  path: '/admin',
  name: 'Admin',
  component: DefaultLayout,
  redirect: '/admin/dashboard',
  meta: {
    title: '管理后台',
    icon: 'Odometer'
  },
  children: [
    {
      path: 'dashboard',
      name: 'Dashboard',
      component: () => import('@/views/admin/DashboardView.vue'),
      meta: {
        title: '仪表盘',
        icon: 'Odometer',
        affix: true
      }
    },
    {
      path: 'profile',
      name: 'Profile',
      component: () => import('@/views/admin/ProfileView.vue'),
      meta: {
        title: '个人中心',
        icon: 'User'
      }
    },
    {
      path: 'statistics',
      name: 'Statistics',
      component: () => import('@/views/admin/StatisticsView.vue'),
      meta: {
        title: '统计分析',
        icon: 'DataAnalysis'
      }
    },
    {
      path: 'settings',
      name: 'Settings',
      component: () => import('@/views/admin/SettingsView.vue'),
      meta: {
        title: '系统设置',
        icon: 'Setting'
      }
    },
    {
      path: 'notification',
      name: 'Notification',
      component: () => import('@/views/admin/NotificationView.vue'),
      meta: {
        title: '通知中心',
        icon: 'Bell'
      }
    }
  ]
}

export default dashboard
