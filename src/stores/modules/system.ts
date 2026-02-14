import { defineStore } from 'pinia'

export interface TabItem {
  path: string
  label: string
  name?: string
  affix?: boolean
}

export interface BreadcrumbItem {
  path: string
  label: string
}

export interface SystemSettings {
  title: string
  enableBreadcrumb: boolean
  enableTabs: boolean
  enableTheme: boolean
}

interface SystemState {
  theme: 'light' | 'dark'
  menuCollapsed: boolean
  breadcrumb: BreadcrumbItem[]
  tabs: TabItem[]
  activeTab: string
  settings: SystemSettings
}

export const useSystemStore = defineStore('system', {
  state: (): SystemState => ({
    theme: 'light',
    menuCollapsed: false,
    breadcrumb: [],
    tabs: [],
    activeTab: '',
    settings: {
      title: '企业级管理系统',
      enableBreadcrumb: true,
      enableTabs: true,
      enableTheme: true
    }
  }),

  getters: {
    getTheme: (state) => state.theme,
    getMenuCollapsed: (state) => state.menuCollapsed,
    getBreadcrumb: (state) => state.breadcrumb,
    getTabs: (state) => state.tabs,
    getActiveTab: (state) => state.activeTab,
    getSettings: (state) => state.settings
  },

  actions: {
    toggleTheme() {
      this.theme = this.theme === 'light' ? 'dark' : 'light'
      this.applyTheme()
    },

    setTheme(theme: 'light' | 'dark') {
      this.theme = theme
      this.applyTheme()
    },

    applyTheme() {
      document.documentElement.setAttribute('data-theme', this.theme)
      if (this.theme === 'dark') {
        document.documentElement.classList.add('dark')
      } else {
        document.documentElement.classList.remove('dark')
      }
    },

    toggleMenuCollapsed() {
      this.menuCollapsed = !this.menuCollapsed
    },

    setMenuCollapsed(collapsed: boolean) {
      this.menuCollapsed = collapsed
    },

    setBreadcrumb(breadcrumb: BreadcrumbItem[]) {
      this.breadcrumb = breadcrumb
    },

    addTab(tab: TabItem) {
      const exists = this.tabs.find((t) => t.path === tab.path)
      if (!exists) {
        this.tabs.push(tab)
      }
      this.activeTab = tab.path
    },

    removeTab(path: string) {
      const index = this.tabs.findIndex((t) => t.path === path)
      if (index > -1) {
        this.tabs.splice(index, 1)
        if (this.activeTab === path) {
          const lastTab = this.tabs[this.tabs.length - 1]
          this.activeTab = lastTab ? lastTab.path : ''
        }
      }
    },

    setActiveTab(path: string) {
      this.activeTab = path
    },

    closeOtherTabs(path: string) {
      this.tabs = this.tabs.filter((t) => t.path === path)
      this.activeTab = path
    },

    closeAllTabs() {
      this.tabs = []
      this.activeTab = ''
    },

    updateSettings(settings: Partial<SystemSettings>) {
      this.settings = { ...this.settings, ...settings }
    }
  },

  persist: {
    key: 'system-store',
    paths: ['theme', 'menuCollapsed']
  }
})

export function useSystemStoreWithOut() {
  return useSystemStore()
}
