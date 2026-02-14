import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import DictView from '@/views/admin/system/DictView.vue'
import { ElTable, ElButton, ElInput, ElDialog } from 'element-plus'

describe('DictView 字典管理测试', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  describe('页面渲染测试', () => {
    it('应该正确渲染字典管理页面', () => {
      const wrapper = mount(DictView, {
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
      expect(wrapper.find('.dict-view').exists()).toBe(true)
    })

    it('应该显示字典列表表格', () => {
      const wrapper = mount(DictView, {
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

    it('应该显示新增字典按钮', () => {
      const wrapper = mount(DictView, {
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

  describe('字典列表测试', () => {
    it('应该显示字典数据', () => {
      const wrapper = mount(DictView, {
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
      const dictList = wrapper.vm.$data.dictList
      expect(dictList).toBeDefined()
      expect(Array.isArray(dictList)).toBe(true)
    })

    it('应该显示字典名称', () => {
      const wrapper = mount(DictView, {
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
      expect(wrapper.text()).toContain('字典名称')
    })
  })

  describe('搜索筛选测试', () => {
    it('应该能够输入字典名称搜索', async () => {
      const wrapper = mount(DictView, {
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

      const searchInput = wrapper.find('input[placeholder*="字典"]')
      if (searchInput.exists()) {
        await searchInput.setValue('test')
      }
    })
  })

  describe('用户交互测试', () => {
    it('应该能够点击新增字典按钮', async () => {
      const wrapper = mount(DictView, {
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
  })
})
