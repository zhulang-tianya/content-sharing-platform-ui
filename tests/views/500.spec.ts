import { describe, it, expect } from 'vitest'
import { mount } from 'vue-router'
import { createRouter, createWebHistory } from 'vue-router'
import ServerError from '@/views/error/500.vue'

describe('500 页面测试', () => {
  describe('页面渲染测试', () => {
    it('应该正确渲染500页面', () => {
      const wrapper = mount(ServerError)
      expect(wrapper.exists()).toBe(true)
      expect(wrapper.find('.error-page').exists()).toBe(true)
    })

    it('应该显示500错误码', () => {
      const wrapper = mount(ServerError)
      expect(wrapper.text()).toContain('500')
    })

    it('应该显示服务器错误提示信息', () => {
      const wrapper = mount(ServerError)
      expect(wrapper.text()).toContain('服务器错误')
    })

    it('应该显示返回首页按钮', () => {
      const wrapper = mount(ServerError)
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

      const wrapper = mount(ServerError, {
        global: {
          router
        }
      })

      const button = wrapper.find('button')
      await button.trigger('click')
    })
  })
})
