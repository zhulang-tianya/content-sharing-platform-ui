import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import ContentView from '@/views/admin/content/ContentView.vue'
import { ElTable, ElButton, ElInput, ElSelect } from 'element-plus'

describe('ContentView 内容管理测试', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  describe('页面渲染测试', () => {
    it('应该正确渲染内容管理页面', () => {
      const wrapper = mount(ContentView, {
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
      expect(wrapper.find('.content-view').exists()).toBe(true)
    })

    it('应该显示内容列表表格', () => {
      const wrapper = mount(ContentView, {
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

    it('应该显示搜索表单', () => {
      const wrapper = mount(ContentView, {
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
      expect(wrapper.findComponent(ElInput).exists()).toBe(true)
    })

    it('应该显示新增按钮', () => {
      const wrapper = mount(ContentView, {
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

  describe('内容列表测试', () => {
    it('应该显示内容数据', () => {
      const wrapper = mount(ContentView, {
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
      const contentList = wrapper.vm.$data.contentList
      expect(contentList).toBeDefined()
      expect(Array.isArray(contentList)).toBe(true)
    })

    it('应该显示内容标题', () => {
      const wrapper = mount(ContentView, {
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
      expect(wrapper.text()).toContain('标题')
    })
  })

  describe('搜索筛选测试', () => {
    it('应该能够输入搜索关键词', async () => {
      const wrapper = mount(ContentView, {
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

      const searchInput = wrapper.find('input[placeholder*="搜索"]')
      if (searchInput.exists()) {
        await searchInput.setValue('test')
        expect(wrapper.vm.$data.searchKeyword).toBe('test')
      }
    })

    it('应该能够选择状态筛选', async () => {
      const wrapper = mount(ContentView, {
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
        await selects[0].vm.$emit('update:modelValue', 'published')
      }
    })
  })

  describe('用户交互测试', () => {
    it('应该能够点击新增按钮', async () => {
      const wrapper = mount(ContentView, {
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

    it('应该能够点击编辑按钮', async () => {
      const wrapper = mount(ContentView, {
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
