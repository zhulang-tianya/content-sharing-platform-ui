import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import DashboardView from '@/views/admin/DashboardView.vue'
import { ElCard, ElButton, ElRadioGroup, ElStatistic } from 'element-plus'

describe('DashboardView 仪表盘测试', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  describe('页面渲染测试', () => {
    it('应该正确渲染仪表盘页面', () => {
      const wrapper = mount(DashboardView, {
        global: {
          components: {
            ElCard,
            ElButton,
            ElRadioGroup,
            ElStatistic
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })
      expect(wrapper.exists()).toBe(true)
      expect(wrapper.find('.dashboard').exists()).toBe(true)
    })

    it('应该显示欢迎标题', () => {
      const wrapper = mount(DashboardView, {
        global: {
          components: {
            ElCard,
            ElButton,
            ElRadioGroup,
            ElStatistic
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })
      expect(wrapper.text()).toContain('欢迎回到')
    })

    it('应该显示统计数据卡片', () => {
      const wrapper = mount(DashboardView, {
        global: {
          components: {
            ElCard,
            ElButton,
            ElRadioGroup,
            ElStatistic
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })
      expect(wrapper.find('.stats-grid').exists()).toBe(true)
      expect(wrapper.findAll('.stat-card').length).toBeGreaterThan(0)
    })

    it('应该显示快速操作按钮', () => {
      const wrapper = mount(DashboardView, {
        global: {
          components: {
            ElCard,
            ElButton,
            ElRadioGroup,
            ElStatistic
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })
      expect(wrapper.findAll('button').length).toBeGreaterThan(0)
    })
  })

  describe('数据展示测试', () => {
    it('应该显示用户统计数据', () => {
      const wrapper = mount(DashboardView, {
        global: {
          components: {
            ElCard,
            ElButton,
            ElRadioGroup,
            ElStatistic
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })
      const stats = wrapper.vm.$data.stats
      expect(stats.some((s: { key: string }) => s.key === 'users')).toBe(true)
    })

    it('应该显示内容统计数据', () => {
      const wrapper = mount(DashboardView, {
        global: {
          components: {
            ElCard,
            ElButton,
            ElRadioGroup,
            ElStatistic
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })
      const stats = wrapper.vm.$data.stats
      expect(stats.some((s: { key: string }) => s.key === 'content')).toBe(true)
    })

    it('应该显示评论统计数据', () => {
      const wrapper = mount(DashboardView, {
        global: {
          components: {
            ElCard,
            ElButton,
            ElRadioGroup,
            ElStatistic
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })
      const stats = wrapper.vm.$data.stats
      expect(stats.some((s: { key: string }) => s.key === 'comments')).toBe(true)
    })
  })

  describe('用户交互测试', () => {
    it('应该能够切换图表周期', async () => {
      const wrapper = mount(DashboardView, {
        global: {
          components: {
            ElCard,
            ElButton,
            ElRadioGroup,
            ElStatistic
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })

      const radioGroup = wrapper.findComponent(ElRadioGroup)
      await radioGroup.vm.$emit('update:modelValue', '7')
      expect(wrapper.vm.$data.chartPeriod).toBe('7')
    })

    it('应该能够点击新建内容按钮', async () => {
      const wrapper = mount(DashboardView, {
        global: {
          components: {
            ElCard,
            ElButton,
            ElRadioGroup,
            ElStatistic
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })

      const button = wrapper.find('button')
      await button.trigger('click')
    })

    it('应该能够点击查看报告按钮', async () => {
      const wrapper = mount(DashboardView, {
        global: {
          components: {
            ElCard,
            ElButton,
            ElRadioGroup,
            ElStatistic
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

  describe('工具函数测试', () => {
    it('formatNumber 函数应该正确格式化数字', () => {
      const wrapper = mount(DashboardView, {
        global: {
          components: {
            ElCard,
            ElButton,
            ElRadioGroup,
            ElStatistic
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })

      const formatNumber = wrapper.vm.$data.formatNumber
      expect(formatNumber(1000)).toBe('1,000')
      expect(formatNumber(1000000)).toBe('1,000,000')
    })
  })
})
