<template>
  <div class="chart-component">
    <div ref="chartRef" class="chart-container" :style="{ height: height + 'px' }"/>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import * as echarts from 'echarts'
import type { EChartsOption } from 'echarts'

interface ChartData {
  xAxis?: string[]
  series?: any[]
  indicator?: any[]
}

interface Props {
  type?: 'line' | 'bar' | 'pie' | 'radar'
  data?: ChartData
  height?: number
  options?: EChartsOption
}

const props = withDefaults(defineProps<Props>(), {
  type: 'line',
  data: () => ({}),
  height: 300,
  options: () => ({})
})

const emit = defineEmits<{
  chartClick: [params: any]
  chartHover: [params: any]
}>()

const chartRef = ref<HTMLElement | null>(null)
let chartInstance: echarts.ECharts | null = null

// 初始化图表
const initChart = () => {
  if (!chartRef.value) return
  
  // 销毁已有实例
  if (chartInstance) {
    chartInstance.dispose()
  }
  
  // 创建新实例
  chartInstance = echarts.init(chartRef.value)
  
  // 监听窗口大小变化
  window.addEventListener('resize', handleResize)
  
  // 绑定事件
  chartInstance.on('click', (params) => {
    emit('chartClick', params)
  })
  
  chartInstance.on('mouseover', (params) => {
    emit('chartHover', params)
  })
  
  // 更新图表
  updateChart()
}

// 更新图表
const updateChart = () => {
  if (!chartInstance) return
  
  // 生成图表配置
  const chartOptions = generateChartOptions()
  
  // 设置配置并渲染
  chartInstance.setOption(chartOptions, true)
}

// 生成图表配置
const generateChartOptions = () => {
  const baseOptions = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'cross',
        label: {
          backgroundColor: '#6a7985'
        }
      }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: props.data.xAxis || []
    },
    yAxis: {
      type: 'value'
    },
    series: [
      {
        name: '数据',
        type: props.type,
        stack: 'Total',
        areaStyle: {},
        emphasis: {
          focus: 'series'
        },
        data: props.data.series || []
      }
    ]
  }
  
  // 根据图表类型调整配置
  switch (props.type) {
    case 'pie':
      return {
        tooltip: {
          trigger: 'item'
        },
        legend: {
          orient: 'vertical',
          left: 'left'
        },
        series: [
          {
            name: '数据',
            type: 'pie',
            radius: '50%',
            data: props.data.series || [],
            emphasis: {
              itemStyle: {
                shadowBlur: 10,
                shadowOffsetX: 0,
                shadowColor: 'rgba(0, 0, 0, 0.5)'
              }
            }
          }
        ]
      }
    case 'bar':
      return {
        tooltip: {
          trigger: 'axis'
        },
        xAxis: {
          type: 'category',
          data: props.data.xAxis || []
        },
        yAxis: {
          type: 'value'
        },
        series: [
          {
            data: props.data.series || [],
            type: 'bar'
          }
        ]
      }
    case 'radar':
      return {
        tooltip: {},
        radar: {
          indicator: props.data.indicator || []
        },
        series: [
          {
            type: 'radar',
            data: props.data.series || []
          }
        ]
      }
    default:
      return baseOptions
  }
}

// 处理窗口大小变化
const handleResize = () => {
  if (chartInstance) {
    chartInstance.resize()
  }
}

// 监听数据变化
watch(
  () => [props.data, props.options, props.type],
  () => {
    updateChart()
  },
  { deep: true }
)

// 生命周期钩子
onMounted(() => {
  initChart()
})

onUnmounted(() => {
  if (chartInstance) {
    chartInstance.dispose()
    chartInstance = null
  }
  window.removeEventListener('resize', handleResize)
})

// 暴露方法
const methods = {
  // 手动更新图表
  update: updateChart,
  // 调整大小
  resize: handleResize
}

defineExpose(methods)
</script>

<style scoped lang="scss">
// 导入变量
@use '@/styles/variables.scss' as *;

.chart-component {
  .chart-container {
    width: 100%;
    min-height: 200px;
  }
}

// 深色主题
:deep(.dark) {
  .chart-component {
    .chart-container {
      background-color: transparent;
    }
  }
}
</style>