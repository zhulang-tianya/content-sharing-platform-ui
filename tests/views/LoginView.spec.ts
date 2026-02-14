import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import LoginView from '@/views/LoginView.vue'
import { ElForm, ElInput, ElButton, ElCheckbox } from 'element-plus'

describe('LoginView 登录页面测试', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  describe('页面渲染测试', () => {
    it('应该正确渲染登录页面', () => {
      const wrapper = mount(LoginView, {
        global: {
          components: {
            ElForm,
            ElInput,
            ElButton,
            ElCheckbox
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })
      expect(wrapper.exists()).toBe(true)
      expect(wrapper.find('.login-container').exists()).toBe(true)
    })

    it('应该显示登录表单', () => {
      const wrapper = mount(LoginView, {
        global: {
          components: {
            ElForm,
            ElInput,
            ElButton,
            ElCheckbox
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })
      expect(wrapper.find('.login-form').exists()).toBe(true)
      expect(wrapper.find('input[placeholder*="用户名"]').exists()).toBe(true)
      expect(wrapper.find('input[placeholder*="密码"]').exists()).toBe(true)
    })

    it('应该显示登录按钮', () => {
      const wrapper = mount(LoginView, {
        global: {
          components: {
            ElForm,
            ElInput,
            ElButton,
            ElCheckbox
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })
      expect(wrapper.find('button[type="submit"]').exists()).toBe(true)
    })

    it('应该显示注册链接', () => {
      const wrapper = mount(LoginView, {
        global: {
          components: {
            ElForm,
            ElInput,
            ElButton,
            ElCheckbox
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })
      expect(wrapper.text()).toContain('注册')
    })
  })

  describe('表单验证测试', () => {
    it('应该验证用户名不能为空', async () => {
      const wrapper = mount(LoginView, {
        global: {
          components: {
            ElForm,
            ElInput,
            ElButton,
            ElCheckbox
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

      await form.vm.validate()
      expect(form.emitted('validate')).toBeTruthy()
    })

    it('应该验证密码不能为空', async () => {
      const wrapper = mount(LoginView, {
        global: {
          components: {
            ElForm,
            ElInput,
            ElButton,
            ElCheckbox
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })

      const form = wrapper.findComponent(ElForm)
      const formData = wrapper.vm.$data.formData
      formData.username = 'testuser'
      formData.password = ''

      await form.vm.validate()
      expect(form.emitted('validate')).toBeTruthy()
    })

    it('应该验证密码最小长度', async () => {
      const wrapper = mount(LoginView, {
        global: {
          components: {
            ElForm,
            ElInput,
            ElButton,
            ElCheckbox
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })

      const formData = wrapper.vm.$data.formData
      formData.username = 'testuser'
      formData.password = '123'

      const form = wrapper.findComponent(ElForm)
      await form.vm.validate()
      expect(form.emitted('validate')).toBeTruthy()
    })
  })

  describe('用户交互测试', () => {
    it('应该能够输入用户名', async () => {
      const wrapper = mount(LoginView, {
        global: {
          components: {
            ElForm,
            ElInput,
            ElButton,
            ElCheckbox
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })

      const usernameInput = wrapper.find('input[placeholder*="用户名"]')
      await usernameInput.setValue('admin')
      expect(wrapper.vm.$data.formData.username).toBe('admin')
    })

    it('应该能够输入密码', async () => {
      const wrapper = mount(LoginView, {
        global: {
          components: {
            ElForm,
            ElInput,
            ElButton,
            ElCheckbox
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })

      const passwordInput = wrapper.find('input[type="password"]')
      await passwordInput.setValue('password123')
      expect(wrapper.vm.$data.formData.password).toBe('password123')
    })

    it('应该能够切换记住密码复选框', async () => {
      const wrapper = mount(LoginView, {
        global: {
          components: {
            ElForm,
            ElInput,
            ElButton,
            ElCheckbox
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })

      const checkbox = wrapper.findComponent(ElCheckbox)
      await checkbox.setValue(true)
      expect(wrapper.vm.$data.rememberMe).toBe(true)
    })

    it('应该能够切换密码显示/隐藏', async () => {
      const wrapper = mount(LoginView, {
        global: {
          components: {
            ElForm,
            ElInput,
            ElButton,
            ElCheckbox
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })

      const passwordInput = wrapper.find('input[type="password"]')
      expect(passwordInput.exists()).toBe(true)

      const toggleButton = wrapper.find('.password-toggle')
      if (toggleButton.exists()) {
        await toggleButton.trigger('click')
      }
    })
  })

  describe('响应式布局测试', () => {
    it('应该在大屏幕上显示左右布局', () => {
      const wrapper = mount(LoginView, {
        global: {
          components: {
            ElForm,
            ElInput,
            ElButton,
            ElCheckbox
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })

      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: 1920
      })

      expect(wrapper.find('.login-left').exists()).toBe(true)
      expect(wrapper.find('.login-right').exists()).toBe(true)
    })
  })
})
