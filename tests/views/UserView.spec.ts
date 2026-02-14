import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import UserView from '@/views/admin/system/UserView.vue'
import { ElTable, ElButton, ElInput, ElSelect } from 'element-plus'

describe('UserView 用户管理测试', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  describe('页面渲染测试', () => {
    it('应该正确渲染用户管理页面', () => {
      const wrapper = mount(UserView, {
        global: {
          components: {
            ElTable,
            ElButton,
            ElInput,
            ElSelect
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })
      expect(wrapper.exists()).toBe(true)
      expect(wrapper.find('.user-view').exists()).toBe(true)
    })

    it('应该显示用户列表表格', () => {
      const wrapper = mount(UserView, {
        global: {
          components: {
            ElTable,
            ElButton,
            ElInput,
            ElSelect
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })
      expect(wrapper.findComponent(ElTable).exists()).toBe(true)
    })

    it('应该显示新增用户按钮', () => {
      const wrapper = mount(UserView, {
        global: {
          components: {
            ElTable,
            ElButton,
            ElInput,
            ElSelect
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

  describe('用户列表测试', () => {
    it('应该显示用户数据', () => {
      const wrapper = mount(UserView, {
        global: {
          components: {
            ElTable,
            ElButton,
            ElInput,
            ElSelect
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })
      const userList = wrapper.vm.$data.userList
      expect(userList).toBeDefined()
      expect(Array.isArray(userList)).toBe(true)
    })

    it('应该显示用户名', () => {
      const wrapper = mount(UserView, {
        global: {
          components: {
            ElTable,
            ElButton,
            ElInput,
            ElSelect
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })
      expect(wrapper.text()).toContain('用户名')
    })
  })

  describe('搜索筛选测试', () => {
    it('应该能够输入用户名搜索', async () => {
      const wrapper = mount(UserView, {
        global: {
          components: {
            ElTable,
            ElButton,
            ElInput,
            ElSelect
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })

      const searchInput = wrapper.find('input[placeholder*="用户名"]')
      if (searchInput.exists()) {
        await searchInput.setValue('admin')
        expect(wrapper.vm.$data.filterForm.username).toBe('admin')
      }
    })

    it('应该能够选择状态筛选', async () => {
      const wrapper = mount(UserView, {
        global: {
          components: {
            ElTable,
            ElButton,
            ElInput,
            ElSelect
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })

      const selects = wrapper.findAllComponents(ElSelect)
      if (selects.length > 0) {
        await selects[0].vm.$emit('update:modelValue', 'enabled')
      }
    })
  })

  describe('用户交互测试', () => {
    it('应该能够点击新增用户按钮', async () => {
      const wrapper = mount(UserView, {
        global: {
          components: {
            ElTable,
            ElButton,
            ElInput,
            ElSelect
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

    it('应该能够编辑用户', async () => {
      const wrapper = mount(UserView, {
        global: {
          components: {
            ElTable,
            ElButton,
            ElInput,
            ElSelect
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
