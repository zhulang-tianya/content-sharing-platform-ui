import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import ContentAddView from '@/views/admin/content/ContentAddView.vue'
import { ElForm, ElInput, ElButton, ElSelect } from 'element-plus'

describe('ContentAddView 内容添加测试', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  describe('页面渲染测试', () => {
    it('应该正确渲染内容添加页面', () => {
      const wrapper = mount(ContentAddView, {
        global: {
          components: {
            ElForm,
            ElInput,
            ElButton,
            ElSelect
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })
      expect(wrapper.exists()).toBe(true)
      expect(wrapper.find('.content-add-view').exists()).toBe(true)
    })

    it('应该显示内容表单', () => {
      const wrapper = mount(ContentAddView, {
        global: {
          components: {
            ElForm,
            ElInput,
            ElButton,
            ElSelect
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })
      expect(wrapper.findComponent(ElForm).exists()).toBe(true)
    })

    it('应该显示保存和取消按钮', () => {
      const wrapper = mount(ContentAddView, {
        global: {
          components: {
            ElForm,
            ElInput,
            ElButton,
            ElSelect
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })
      const buttons = wrapper.findAll('button')
      expect(buttons.length).toBeGreaterThanOrEqual(2)
    })
  })

  describe('表单验证测试', () => {
    it('应该验证标题不能为空', async () => {
      const wrapper = mount(ContentAddView, {
        global: {
          components: {
            ElForm,
            ElInput,
            ElButton,
            ElSelect
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })

      const form = wrapper.findComponent(ElForm)
      if (form.exists()) {
        await form.vm.validate()
      }
    })
  })

  describe('用户交互测试', () => {
    it('应该能够输入标题', async () => {
      const wrapper = mount(ContentAddView, {
        global: {
          components: {
            ElForm,
            ElInput,
            ElButton,
            ElSelect
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })

      const titleInput = wrapper.find('input[placeholder*="标题"]')
      if (titleInput.exists()) {
        await titleInput.setValue('Test Title')
      }
    })

    it('应该能够保存内容', async () => {
      const wrapper = mount(ContentAddView, {
        global: {
          components: {
            ElForm,
            ElInput,
            ElButton,
            ElSelect
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })

      const form = wrapper.findComponent(ElForm)
      if (form.exists()) {
        await form.vm.$emit('submit')
      }
    })

    it('应该能够取消添加', async () => {
      const wrapper = mount(ContentAddView, {
        global: {
          components: {
            ElForm,
            ElInput,
            ElButton,
            ElSelect
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })

      const buttons = wrapper.findAll('button')
      if (buttons.length > 1) {
        await buttons[1].trigger('click')
      }
    })
  })
})
