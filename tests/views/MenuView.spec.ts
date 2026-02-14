import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import MenuView from '@/views/admin/system/MenuView.vue'
import { ElTree, ElButton, ElInput, ElDialog } from 'element-plus'

describe('MenuView 菜单管理测试', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  describe('页面渲染测试', () => {
    it('应该正确渲染菜单管理页面', () => {
      const wrapper = mount(MenuView, {
        global: {
          components: {
            ElTree,
            ElButton,
            ElInput,
            ElDialog
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })
      expect(wrapper.exists()).toBe(true)
      expect(wrapper.find('.menu-view').exists()).toBe(true)
    })

    it('应该显示菜单树', () => {
      const wrapper = mount(MenuView, {
        global: {
          components: {
            ElTree,
            ElButton,
            ElInput,
            ElDialog
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })
      expect(wrapper.findComponent(ElTree).exists()).toBe(true)
    })

    it('应该显示新增菜单按钮', () => {
      const wrapper = mount(MenuView, {
        global: {
          components: {
            ElTree,
            ElButton,
            ElInput,
            ElDialog
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })
      const buttons = wrapper.findAll('button')
      expect(buttons.some((b: { text: () => string }) => b.text().includes('新增'))).toBe(true)
    })
  })

  describe('菜单树测试', () => {
    it('应该显示菜单数据', () => {
      const wrapper = mount(MenuView, {
        global: {
          components: {
            ElTree,
            ElButton,
            ElInput,
            ElDialog
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })
      const menuList = wrapper.vm.$data.menuList
      expect(menuList).toBeDefined()
      expect(Array.isArray(menuList)).toBe(true)
    })
  })

  describe('用户交互测试', () => {
    it('应该能够点击新增菜单按钮', async () => {
      const wrapper = mount(MenuView, {
        global: {
          components: {
            ElTree,
            ElButton,
            ElInput,
            ElDialog
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })

      const addButton = wrapper.find('button')
      await addButton.trigger('click')
    })

    it('应该能够编辑菜单', async () => {
      const wrapper = mount(MenuView, {
        global: {
          components: {
            ElTree,
            ElButton,
            ElInput,
            ElDialog
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })

      const editButtons = wrapper.findAll('button')
      if (editButtons.length > 1) {
        await editButtons[1].trigger('click')
      }
    })
  })
})
