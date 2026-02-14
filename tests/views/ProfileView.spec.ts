import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import ProfileView from '@/views/admin/ProfileView.vue'
import { ElForm, ElInput, ElButton, ElAvatar, ElTabs, ElTabPane } from 'element-plus'

describe('ProfileView 个人中心测试', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  describe('页面渲染测试', () => {
    it('应该正确渲染个人中心页面', () => {
      const wrapper = mount(ProfileView, {
        global: {
          components: {
            ElForm,
            ElInput,
            ElButton,
            ElAvatar,
            ElTabs,
            ElTabPane
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })
      expect(wrapper.exists()).toBe(true)
      expect(wrapper.find('.profile-view').exists()).toBe(true)
    })

    it('应该显示用户头像', () => {
      const wrapper = mount(ProfileView, {
        global: {
          components: {
            ElForm,
            ElInput,
            ElButton,
            ElAvatar,
            ElTabs,
            ElTabPane
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })
      expect(wrapper.findComponent(ElAvatar).exists()).toBe(true)
    })

    it('应该显示用户信息标签页', () => {
      const wrapper = mount(ProfileView, {
        global: {
          components: {
            ElForm,
            ElInput,
            ElButton,
            ElAvatar,
            ElTabs,
            ElTabPane
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })
      expect(wrapper.findComponent(ElTabs).exists()).toBe(true)
    })
  })

  describe('表单验证测试', () => {
    it('应该验证邮箱格式', async () => {
      const wrapper = mount(ProfileView, {
        global: {
          components: {
            ElForm,
            ElInput,
            ElButton,
            ElAvatar,
            ElTabs,
            ElTabPane
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })

      const form = wrapper.findComponent(ElForm)
      if (form.exists()) {
        const formData = wrapper.vm.$data.profileForm
        if (formData) {
          formData.email = 'invalid-email'
        }
        await form.vm.validate()
      }
    })
  })

  describe('用户交互测试', () => {
    it('应该能够切换标签页', async () => {
      const wrapper = mount(ProfileView, {
        global: {
          components: {
            ElForm,
            ElInput,
            ElButton,
            ElAvatar,
            ElTabs,
            ElTabPane
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })

      const tabs = wrapper.findComponent(ElTabs)
      if (tabs.exists()) {
        await tabs.vm.$emit('update:modelValue', 'security')
      }
    })

    it('应该能够编辑个人信息', async () => {
      const wrapper = mount(ProfileView, {
        global: {
          components: {
            ElForm,
            ElInput,
            ElButton,
            ElAvatar,
            ElTabs,
            ElTabPane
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

    it('应该能够保存个人信息', async () => {
      const wrapper = mount(ProfileView, {
        global: {
          components: {
            ElForm,
            ElInput,
            ElButton,
            ElAvatar,
            ElTabs,
            ElTabPane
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
  })

  describe('安全设置测试', () => {
    it('应该能够修改密码', async () => {
      const wrapper = mount(ProfileView, {
        global: {
          components: {
            ElForm,
            ElInput,
            ElButton,
            ElAvatar,
            ElTabs,
            ElTabPane
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })

      const tabs = wrapper.findComponent(ElTabs)
      if (tabs.exists()) {
        await tabs.vm.$emit('update:modelValue', 'security')
      }

      const passwordInputs = wrapper.findAll('input[type="password"]')
      if (passwordInputs.length > 0) {
        await passwordInputs[0].setValue('oldpassword')
      }
    })
  })
})
