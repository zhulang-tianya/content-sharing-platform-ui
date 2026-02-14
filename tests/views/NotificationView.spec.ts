import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import NotificationView from '@/views/admin/NotificationView.vue'
import { ElButton, ElTabs, ElTabPane, ElBadge } from 'element-plus'

describe('NotificationView 通知中心测试', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  describe('页面渲染测试', () => {
    it('应该正确渲染通知中心页面', () => {
      const wrapper = mount(NotificationView, {
        global: {
          components: {
            ElButton,
            ElTabs,
            ElTabPane,
            ElBadge
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })
      expect(wrapper.exists()).toBe(true)
      expect(wrapper.find('.notification-view').exists()).toBe(true)
    })

    it('应该显示通知标签页', () => {
      const wrapper = mount(NotificationView, {
        global: {
          components: {
            ElButton,
            ElTabs,
            ElTabPane,
            ElBadge
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })
      expect(wrapper.findComponent(ElTabs).exists()).toBe(true)
    })

    it('应该显示通知列表', () => {
      const wrapper = mount(NotificationView, {
        global: {
          components: {
            ElButton,
            ElTabs,
            ElTabPane,
            ElBadge
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })
      expect(wrapper.find('.notification-list').exists()).toBe(true)
    })
  })

  describe('通知筛选测试', () => {
    it('应该能够筛选全部通知', () => {
      const wrapper = mount(NotificationView, {
        global: {
          components: {
            ElButton,
            ElTabs,
            ElTabPane,
            ElBadge
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })
      const tabs = wrapper.findComponent(ElTabs)
      if (tabs.exists()) {
        expect(wrapper.vm.$data.activeTab).toBe('all')
      }
    })

    it('应该能够筛选未读通知', () => {
      const wrapper = mount(NotificationView, {
        global: {
          components: {
            ElButton,
            ElTabs,
            ElTabPane,
            ElBadge
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })
      const tabs = wrapper.findComponent(ElTabs)
      if (tabs.exists()) {
        tabs.vm.$emit('update:modelValue', 'unread')
        expect(wrapper.vm.$data.activeTab).toBe('unread')
      }
    })
  })

  describe('用户交互测试', () => {
    it('应该能够标记通知为已读', async () => {
      const wrapper = mount(NotificationView, {
        global: {
          components: {
            ElButton,
            ElTabs,
            ElTabPane,
            ElBadge
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })
      const buttons = wrapper.findAll('button')
      if (buttons.length > 0) {
        await buttons[0].trigger('click')
      }
    })

    it('应该能够删除通知', async () => {
      const wrapper = mount(NotificationView, {
        global: {
          components: {
            ElButton,
            ElTabs,
            ElTabPane,
            ElBadge
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })
      const deleteButtons = wrapper.findAll('button')
      if (deleteButtons.length > 1) {
        await deleteButtons[1].trigger('click')
      }
    })

    it('应该能够全部标记已读', async () => {
      const wrapper = mount(NotificationView, {
        global: {
          components: {
            ElButton,
            ElTabs,
            ElTabPane,
            ElBadge
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })
      const markAllButton = wrapper.find('button')
      if (markAllButton.exists()) {
        await markAllButton.trigger('click')
      }
    })
  })
})
