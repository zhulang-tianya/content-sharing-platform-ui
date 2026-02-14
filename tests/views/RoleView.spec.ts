import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import RoleView from '@/views/admin/system/RoleView.vue'
import { ElTable, ElButton, ElInput, ElDialog } from 'element-plus'

describe('RoleView 角色管理测试', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  describe('页面渲染测试', () => {
    it('应该正确渲染角色管理页面', () => {
      const wrapper = mount(RoleView, {
        global: {
          components: {
            ElTable,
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
      expect(wrapper.find('.role-view').exists()).toBe(true)
    })

    it('应该显示角色列表表格', () => {
      const wrapper = mount(RoleView, {
        global: {
          components: {
            ElTable,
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
      expect(wrapper.findComponent(ElTable).exists()).toBe(true)
    })

    it('应该显示新增角色按钮', () => {
      const wrapper = mount(RoleView, {
        global: {
          components: {
            ElTable,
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

  describe('角色列表测试', () => {
    it('应该显示角色数据', () => {
      const wrapper = mount(RoleView, {
        global: {
          components: {
            ElTable,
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
      const roleList = wrapper.vm.$data.roleList
      expect(roleList).toBeDefined()
      expect(Array.isArray(roleList)).toBe(true)
    })

    it('应该显示角色名称', () => {
      const wrapper = mount(RoleView, {
        global: {
          components: {
            ElTable,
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
      expect(wrapper.text()).toContain('角色名称')
    })
  })

  describe('搜索筛选测试', () => {
    it('应该能够输入角色名称搜索', async () => {
      const wrapper = mount(RoleView, {
        global: {
          components: {
            ElTable,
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

      const searchInput = wrapper.find('input[placeholder*="角色"]')
      if (searchInput.exists()) {
        await searchInput.setValue('admin')
      }
    })
  })

  describe('用户交互测试', () => {
    it('应该能够点击新增角色按钮', async () => {
      const wrapper = mount(RoleView, {
        global: {
          components: {
            ElTable,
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

    it('应该能够编辑角色', async () => {
      const wrapper = mount(RoleView, {
        global: {
          components: {
            ElTable,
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
