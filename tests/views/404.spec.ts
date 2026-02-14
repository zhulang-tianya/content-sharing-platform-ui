import { describe, it, expect } from 'vitest'
import { mount } from 'vue-router'
import { createRouter, createWebHistory } from 'vue-router'
import NotFound from '@/views/error/404.vue'

describe('404 页面测试', () => {
  describe('页面渲染测试', () => {
    it('应该正确渲染404页面', () => {
      const wrapper = mount(NotFound)
      expect(wrapper.exists()).toBe(true)
      expect(wrapper.find('.error-page').exists()).toBe(true)
    })

    it('应该显示404错误码', () => {
      const wrapper = mount(NotFound)
      expect(wrapper.text()).toContain('404')
    })

    it('应该显示错误提示信息', () => {
      const wrapper = mount(NotFound)
      expect(wrapper.text()).toContain('页面不存在')
    })

    it('应该显示返回首页按钮', () => {
      const wrapper = mount(NotFound)
      expect(wrapper.find('button').exists()).toBe(true)
      expect(wrapper.text()).toContain('返回首页')
    })
  })

  describe('用户交互测试', () => {
    it('应该能够点击返回首页按钮', async () => {
      const router = createRouter({
        history: createWebHistory(),
        routes: [
          { path: '/', name: 'Home', component: { template: '<div>Home</div>' } },
          { path: '/:pathMatch(.*)*', name: 'NotFound', component: NotFound }
        ]
      })

      const wrapper = mount(NotFound, {
        global: {
          router
        }
      })

      const button = wrapper.find('button')
      await button.trigger('click')
    })
  })

  describe('响应式布局测试', () => {
    it('应该正确显示错误动画', () => {
      const wrapper = mount(NotFound)
      expect(wrapper.find('.error-animation').exists()).toBe(true)
    })
  })
})
