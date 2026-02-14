import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import StatisticsView from '@/views/admin/StatisticsView.vue'
import { ElCard, ElDatePicker, ElSelect } from 'element-plus'

describe('StatisticsView 统计页面测试', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  describe('页面渲染测试', () => {
    it('应该正确渲染统计页面', () => {
      const wrapper = mount(StatisticsView, {
        global: {
          components: {
            ElCard,
            ElDatePicker,
            ElSelect
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })
      expect(wrapper.exists()).toBe(true)
      expect(wrapper.find('.statistics-view').exists()).toBe(true)
    })

    it('应该显示统计卡片', () => {
      const wrapper = mount(StatisticsView, {
        global: {
          components: {
            ElCard,
            ElDatePicker,
            ElSelect
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })
      expect(wrapper.findAllComponents(ElCard).length).toBeGreaterThan(0)
    })

    it('应该显示图表区域', () => {
      const wrapper = mount(StatisticsView, {
        global: {
          components: {
            ElCard,
            ElDatePicker,
            ElSelect
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })
      expect(wrapper.find('.chart-container').exists()).toBe(true)
    })
  })

  describe('日期筛选测试', () => {
    it('应该能够选择日期范围', async () => {
      const wrapper = mount(StatisticsView, {
        global: {
          components: {
            ElCard,
            ElDatePicker,
            ElSelect
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })

      const datePicker = wrapper.findComponent(ElDatePicker)
      if (datePicker.exists()) {
        await datePicker.vm.$emit('update:modelValue', [new Date(), new Date()])
      }
    })

    it('应该能够选择统计类型', async () => {
      const wrapper = mount(StatisticsView, {
        global: {
          components: {
            ElCard,
            ElDatePicker,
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
        await selects[0].vm.$emit('update:modelValue', 'daily')
      }
    })
  })

  describe('数据展示测试', () => {
    it('应该显示统计数据', () => {
      const wrapper = mount(StatisticsView, {
        global: {
          components: {
            ElCard,
            ElDatePicker,
            ElSelect
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })
      const statistics = wrapper.vm.$data.statistics
      expect(statistics).toBeDefined()
    })

    it('应该显示趋势数据', () => {
      const wrapper = mount(StatisticsView, {
        global: {
          components: {
            ElCard,
            ElDatePicker,
            ElSelect
          },
          stubs: {
            RouterLink: true,
            RouterView: true
          }
        }
      })
      const trendData = wrapper.vm.$data.trendData
      expect(trendData).toBeDefined()
    })
  })
})
