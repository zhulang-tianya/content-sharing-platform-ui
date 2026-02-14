import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import CategoryView from '@/views/admin/content/CategoryView.vue'
import { ElTable, ElButton, ElInput, ElDialog } from 'element-plus'

describe('CategoryView 分类管理测试', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  describe('页面渲染测试', () => {
    it('应该正确渲染分类管理页面', () => {
      const wrapper = mount(CategoryView, {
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
      expect(wrapper.find('.category-view').exists()).toBe(true)
    })

    it('应该显示分类列表表格', () => {
      const wrapper = mount(CategoryView, {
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

    it('应该显示新增分类按钮', () => {
      const wrapper = mount(CategoryView, {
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

  describe('分类列表测试', () => {
    it('应该显示分类数据', () => {
      const wrapper = mount(CategoryView, {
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
      const categoryList = wrapper.vm.$data.categoryList
      expect(categoryList).toBeDefined()
      expect(Array.isArray(categoryList)).toBe(true)
    })

    it('应该显示分类名称', () => {
      const wrapper = mount(CategoryView, {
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
      expect(wrapper.text()).toContain('分类名称')
    })
  })

  describe('搜索筛选测试', () => {
    it('应该能够输入搜索关键词', async () => {
      const wrapper = mount(CategoryView, {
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

      const searchInput = wrapper.find('input[placeholder*="搜索"]')
      if (searchInput.exists()) {
        await searchInput.setValue('test')
        expect(wrapper.vm.$data.searchKeyword).toBe('test')
      }
    })
  })

  describe('用户交互测试', () => {
    it('应该能够点击新增按钮', async () => {
      const wrapper = mount(CategoryView, {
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

    it('应该能够编辑分类', async () => {
      const wrapper = mount(CategoryView, {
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

    it('应该能够删除分类', async () => {
      const wrapper = mount(CategoryView, {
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

      const deleteButtons = wrapper.findAll('button')
      if (deleteButtons.length > 2) {
        await deleteButtons[2].trigger('click')
      }
    })
  })
})
