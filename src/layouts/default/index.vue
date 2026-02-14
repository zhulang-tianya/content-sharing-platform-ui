<template>
  <div class="app-layout" :class="{ 'sidebar-collapsed': menuCollapsed }">
    <Sidebar :collapsed="menuCollapsed" :menus="menus" />

    <div class="layout-main">
      <Header
        :collapsed="menuCollapsed"
        :show-breadcrumb="showBreadcrumb"
        @toggle-collapsed="toggleCollapsed"
      />

      <Tabs v-if="showTabs" />

      <main class="layout-content">
        <router-view v-slot="{ Component, route }">
          <transition name="page-slide" mode="out-in">
            <keep-alive :include="cachedViews">
              <component :is="Component" :key="route.path" />
            </keep-alive>
          </transition>
        </router-view>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import Sidebar from './components/Sidebar.vue'
import Header from './components/Header.vue'
import Tabs from './components/Tabs.vue'
import { useSystemStore } from '@/stores/modules/system'

const route = useRoute()
const systemStore = useSystemStore()

const menuCollapsed = computed(() => systemStore.getMenuCollapsed)
const settings = computed(() => systemStore.getSettings)
const showBreadcrumb = computed(() => settings.value.enableBreadcrumb)
const showTabs = computed(() => settings.value.enableTabs)

const menus = computed(() => [
  {
    path: '/admin/dashboard',
    name: '仪表盘',
    icon: 'Odometer',
    meta: { title: '仪表盘', affix: true }
  },
  {
    path: '/admin/profile',
    name: '个人中心',
    icon: 'User',
    meta: { title: '个人中心' }
  },
  {
    path: '/admin/statistics',
    name: '统计分析',
    icon: 'DataAnalysis',
    meta: { title: '统计分析' }
  },
  {
    path: '/admin/system',
    name: '系统管理',
    icon: 'Setting',
    meta: { title: '系统管理' },
    children: [
      { path: '/admin/system/user', name: '用户管理', icon: 'User', meta: { title: '用户管理' } },
      {
        path: '/admin/system/role',
        name: '角色管理',
        icon: 'UserFilled',
        meta: { title: '角色管理' }
      },
      { path: '/admin/system/menu', name: '菜单管理', icon: 'Menu', meta: { title: '菜单管理' } },
      {
        path: '/admin/system/dict',
        name: '字典管理',
        icon: 'Collection',
        meta: { title: '字典管理' }
      },
      { path: '/admin/system/log', name: '操作日志', icon: 'Document', meta: { title: '操作日志' } }
    ]
  },
  {
    path: '/admin/content',
    name: '内容管理',
    icon: 'Document',
    meta: { title: '内容管理' },
    children: [
      { path: '/admin/content/list', name: '内容列表', icon: 'List', meta: { title: '内容列表' } },
      {
        path: '/admin/content/category',
        name: '分类管理',
        icon: 'Folder',
        meta: { title: '分类管理' }
      }
    ]
  },
  {
    path: '/admin/settings',
    name: '系统设置',
    icon: 'Tools',
    meta: { title: '系统设置' }
  }
])

const cachedViews = ref<string[]>([])

function toggleCollapsed() {
  systemStore.toggleMenuCollapsed()
}

watch(
  () => route.name,
  name => {
    if (name && route.meta?.keepAlive && !cachedViews.value.includes(name as string)) {
      cachedViews.value.push(name as string)
    }
  },
  { immediate: true }
)
</script>

<style scoped lang="scss">
@use '@/styles/variables.scss' as *;

.app-layout {
  display: flex;
  min-height: 100vh;
  background-color: $bg-color-page;
  font-family: $primary-font;
}

.layout-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
  margin-left: 260px;
  transition: margin-left 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.sidebar-collapsed .layout-main {
  margin-left: 80px;
}

.layout-content {
  flex: 1;
  padding: 24px;
  overflow-y: auto;
  background-color: $bg-color-page;
}

// Page transition animations
.page-slide-enter-active,
.page-slide-leave-active {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.page-slide-enter-from {
  opacity: 0;
  transform: translateY(12px);
}

.page-slide-leave-to {
  opacity: 0;
  transform: translateY(-12px);
}

// Responsive adjustments
@media (max-width: 1024px) {
  .layout-main {
    margin-left: 80px;
  }

  .sidebar-collapsed .layout-main {
    margin-left: 0;
  }
}

@media (max-width: 768px) {
  .layout-main {
    margin-left: 80px;
  }

  .sidebar-collapsed .layout-main {
    margin-left: 0;
  }

  .layout-content {
    padding: 16px;
  }
}
</style>
