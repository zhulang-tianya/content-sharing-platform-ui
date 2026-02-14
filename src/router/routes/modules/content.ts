import type { AppRouteRecordRaw } from '@/types/router'
import { DefaultLayout } from '@/layouts'

const content: AppRouteRecordRaw = {
  path: '/admin/content',
  name: 'Content',
  component: DefaultLayout,
  redirect: '/admin/content/list',
  meta: {
    title: '内容管理',
    icon: 'Document',
    orderNo: 2
  },
  children: [
    {
      path: 'list',
      name: 'ContentList',
      component: () => import('@/views/admin/content/ContentView.vue'),
      meta: {
        title: '内容列表',
        icon: 'List'
      }
    },
    {
      path: 'add',
      name: 'ContentAdd',
      component: () => import('@/views/admin/content/ContentAddView.vue'),
      meta: {
        title: '添加内容',
        icon: 'Plus',
        hideMenu: true
      }
    },
    {
      path: 'edit/:id',
      name: 'ContentEdit',
      component: () => import('@/views/admin/content/ContentAddView.vue'),
      meta: {
        title: '编辑内容',
        icon: 'Edit',
        hideMenu: true
      }
    },
    {
      path: 'category',
      name: 'ContentCategory',
      component: () => import('@/views/admin/content/CategoryView.vue'),
      meta: {
        title: '分类管理',
        icon: 'Folder'
      }
    }
  ]
}

export default content
