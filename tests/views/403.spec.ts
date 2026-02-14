import { describe, it, expect } from 'vitest'
import { mount } from 'vue-router'
import { createRouter, createWebHistory } from 'vue-router'
import Forbidden from '@/views/error/403.vue'

describe('403 页面测试', () => {
  describe('页面渲染测试', () => {
    it('应该正确渲染403页面', () => {
      const wrapper = mount(Forbidden)
      expect(wrapper.exists()).toBe(true)
      expect(wrapper.find('.error-page').exists()).toBe(true)
    })

    it('应该显示403错误码', () => {
      const wrapper = mount(Forbidden)
      expect(wrapper.text()).toContain('403')
    })

    it('应该显示无权限提示信息', () => {
      const wrapper = mount(Forbidden)
      expect(wrapper.text()).toContain('无权限')
    })

    it('应该显示返回首页按钮', () => {
      const wrapper = mount(Forbidden)
      expect(wrapper.find('button').exists()).toBe(true)
    })
  })

  describe('用户交互测试', () => {
    it('应该能够点击返回按钮', async () => {
      const router = createRouter({
        history: createWebHistory(),
        routes: [
          { path: '/', name: 'Home', component: { template: '<div>Home</div>' } }
        ]
      })

      const wrapper = mount(Forbidden, {
        global: {
          router
        }
      })

      const button = wrapper.find('button')
      await button.trigger('click')
    })
  })
})
