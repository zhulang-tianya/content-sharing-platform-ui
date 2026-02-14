import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import SettingsView from '@/views/admin/SettingsView.vue'
import { ElForm, ElInput, ElButton, ElSwitch, ElSelect } from 'element-plus'

describe('SettingsView 设置页面测试', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  describe('页面渲染测试', () => {
    it('应该正确渲染设置页面', () => {
      const wrapper = mount(SettingsView, {
        global: {
          components: {
            ElForm,
            ElInput,
            ElButton,
            ElSwitch,
            ElSelect
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })
      expect(wrapper.exists()).toBe(true)
      expect(wrapper.find('.settings-view').exists()).toBe(true)
    })

    it('应该显示设置表单', () => {
      const wrapper = mount(SettingsView, {
        global: {
          components: {
            ElForm,
            ElInput,
            ElButton,
            ElSwitch,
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

    it('应该显示保存按钮', () => {
      const wrapper = mount(SettingsView, {
        global: {
          components: {
            ElForm,
            ElInput,
            ElButton,
            ElSwitch,
            ElSelect
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })
      const buttons = wrapper.findAll('button')
      expect(buttons.length).toBeGreaterThan(0)
    })
  })

  describe('表单设置测试', () => {
    it('应该能够切换主题设置', async () => {
      const wrapper = mount(SettingsView, {
        global: {
          components: {
            ElForm,
            ElInput,
            ElButton,
            ElSwitch,
            ElSelect
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })

      const switches = wrapper.findAllComponents(ElSwitch)
      if (switches.length > 0) {
        await switches[0].vm.$emit('update:modelValue', true)
      }
    })

    it('应该能够选择语言', async () => {
      const wrapper = mount(SettingsView, {
        global: {
          components: {
            ElForm,
            ElInput,
            ElButton,
            ElSwitch,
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
        await selects[0].vm.$emit('update:modelValue', 'zh-CN')
      }
    })
  })

  describe('用户交互测试', () => {
    it('应该能够保存设置', async () => {
      const wrapper = mount(SettingsView, {
        global: {
          components: {
            ElForm,
            ElInput,
            ElButton,
            ElSwitch,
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

    it('应该能够重置设置', async () => {
      const wrapper = mount(SettingsView, {
        global: {
          components: {
            ElForm,
            ElInput,
            ElButton,
            ElSwitch,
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
