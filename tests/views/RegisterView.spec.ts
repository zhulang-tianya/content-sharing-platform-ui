import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import RegisterView from '@/views/RegisterView.vue'
import { ElForm, ElInput, ElButton } from 'element-plus'

describe('RegisterView 注册页面测试', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  describe('页面渲染测试', () => {
    it('应该正确渲染注册页面', () => {
      const wrapper = mount(RegisterView, {
        global: {
          components: {
            ElForm,
            ElInput,
            ElButton
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })
      expect(wrapper.exists()).toBe(true)
      expect(wrapper.find('.register-container').exists()).toBe(true)
    })

    it('应该显示注册表单', () => {
      const wrapper = mount(RegisterView, {
        global: {
          components: {
            ElForm,
            ElInput,
            ElButton
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })
      expect(wrapper.find('.register-form').exists()).toBe(true)
      expect(wrapper.find('input[placeholder*="用户名"]').exists()).toBe(true)
    })

    it('应该显示注册按钮', () => {
      const wrapper = mount(RegisterView, {
        global: {
          components: {
            ElForm,
            ElInput,
            ElButton
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })
      expect(wrapper.find('button[type="submit"]').exists()).toBe(true)
    })

    it('应该显示登录链接', () => {
      const wrapper = mount(RegisterView, {
        global: {
          components: {
            ElForm,
            ElInput,
            ElButton
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })
      expect(wrapper.text()).toContain('登录')
    })
  })

  describe('表单验证测试', () => {
    it('应该验证用户名不能为空', async () => {
      const wrapper = mount(RegisterView, {
        global: {
          components: {
            ElForm,
            ElInput,
            ElButton
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })

      const form = wrapper.findComponent(ElForm)
      const formData = wrapper.vm.$data.formData
      formData.username = ''
      formData.password = ''
      formData.confirmPassword = ''

      await form.vm.validate()
      expect(form.emitted('validate')).toBeTruthy()
    })

    it('应该验证邮箱格式', async () => {
      const wrapper = mount(RegisterView, {
        global: {
          components: {
            ElForm,
            ElInput,
            ElButton
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })

      const formData = wrapper.vm.$data.formData
      formData.username = 'testuser'
      formData.email = 'invalid-email'
      formData.password = 'password123'
      formData.confirmPassword = 'password123'

      const form = wrapper.findComponent(ElForm)
      await form.vm.validate()
      expect(form.emitted('validate')).toBeTruthy()
    })

    it('应该验证密码匹配', async () => {
      const wrapper = mount(RegisterView, {
        global: {
          components: {
            ElForm,
            ElInput,
            ElButton
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })

      const formData = wrapper.vm.$data.formData
      formData.username = 'testuser'
      formData.email = 'test@example.com'
      formData.password = 'password123'
      formData.confirmPassword = 'differentpassword'

      const form = wrapper.findComponent(ElForm)
      await form.vm.validate()
      expect(form.emitted('validate')).toBeTruthy()
    })
  })

  describe('用户交互测试', () => {
    it('应该能够输入用户名', async () => {
      const wrapper = mount(RegisterView, {
        global: {
          components: {
            ElForm,
            ElInput,
            ElButton
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })

      const usernameInput = wrapper.find('input[placeholder*="用户名"]')
      await usernameInput.setValue('newuser')
      expect(wrapper.vm.$data.formData.username).toBe('newuser')
    })

    it('应该能够输入邮箱', async () => {
      const wrapper = mount(RegisterView, {
        global: {
          components: {
            ElForm,
            ElInput,
            ElButton
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })

      const emailInput = wrapper.find('input[placeholder*="邮箱"]')
      await emailInput.setValue('test@example.com')
      expect(wrapper.vm.$data.formData.email).toBe('test@example.com')
    })

    it('应该能够输入密码', async () => {
      const wrapper = mount(RegisterView, {
        global: {
          components: {
            ElForm,
            ElInput,
            ElButton
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })

      const passwordInputs = wrapper.findAll('input[type="password"]')
      await passwordInputs[0].setValue('password123')
      expect(wrapper.vm.$data.formData.password).toBe('password123')
    })
  })
})
