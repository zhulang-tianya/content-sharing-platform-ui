<template>
  <div class="statistics-view">
    <div class="page-header">
      <h2 class="page-title">统计分析</h2>
      <div class="page-actions">
        <el-button type="primary" @click="handleExportReport">
          <el-icon><Download /></el-icon>
          导出报告
        </el-button>
        <el-button @click="handleRefreshData">
          <el-icon><Refresh /></el-icon>
          刷新数据
        </el-button>
      </div>
    </div>

    <div class="time-range">
      <el-card shadow="hover">
        <el-form :inline="true">
          <el-form-item label="时间范围">
            <el-date-picker
              v-model="timeRange"
              type="daterange"
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              style="width: 300px"
            />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="handleQuery">查询</el-button>
            <el-button @click="resetTimeRange">重置</el-button>
          </el-form-item>
        </el-form>
      </el-card>
    </div>

    <div class="stats-cards">
      <el-card class="stat-card" shadow="hover">
        <div class="stat-content">
          <div class="stat-info">
            <h3 class="stat-value">{{ totalViews.toLocaleString() }}</h3>
            <p class="stat-label">总浏览量</p>
          </div>
          <div class="stat-icon view-icon">
            <el-icon :size="24"><View /></el-icon>
          </div>
        </div>
        <div class="stat-footer">
          <span class="stat-change positive">+18.5%</span>
          <span class="stat-time">较上期</span>
        </div>
      </el-card>

      <el-card class="stat-card" shadow="hover">
        <div class="stat-content">
          <div class="stat-info">
            <h3 class="stat-value">{{ totalComments.toLocaleString() }}</h3>
            <p class="stat-label">总评论数</p>
          </div>
          <div class="stat-icon comment-icon">
            <el-icon :size="24"><ChatLineRound /></el-icon>
          </div>
        </div>
        <div class="stat-footer">
          <span class="stat-change positive">+12.3%</span>
          <span class="stat-time">较上期</span>
        </div>
      </el-card>

      <el-card class="stat-card" shadow="hover">
        <div class="stat-content">
          <div class="stat-info">
            <h3 class="stat-value">{{ totalUsers.toLocaleString() }}</h3>
            <p class="stat-label">新增用户</p>
          </div>
          <div class="stat-icon user-icon">
            <el-icon :size="24"><User /></el-icon>
          </div>
        </div>
        <div class="stat-footer">
          <span class="stat-change positive">+8.7%</span>
          <span class="stat-time">较上期</span>
        </div>
      </el-card>

      <el-card class="stat-card" shadow="hover">
        <div class="stat-content">
          <div class="stat-info">
            <h3 class="stat-value">{{ totalContents.toLocaleString() }}</h3>
            <p class="stat-label">新增内容</p>
          </div>
          <div class="stat-icon content-icon">
            <el-icon :size="24"><Document /></el-icon>
          </div>
        </div>
        <div class="stat-footer">
          <span class="stat-change positive">+5.2%</span>
          <span class="stat-time">较上期</span>
        </div>
      </el-card>
    </div>

    <div class="charts-section">
      <el-card class="chart-card" shadow="hover">
        <template #header>
          <span>访问趋势</span>
        </template>
        <ChartComponent
          type="line"
          :x-axis="visitTrendData.xAxis"
          :series="visitTrendData.series"
          :height="300"
        />
      </el-card>

      <el-card class="chart-card" shadow="hover">
        <template #header>
          <span>内容分类分布</span>
        </template>
        <ChartComponent type="pie" :series="categoryDistributionData.series" :height="300" />
      </el-card>

      <el-card class="chart-card wide" shadow="hover">
        <template #header>
          <span>热门内容</span>
        </template>
        <el-table :data="hotContentList" style="width: 100%">
          <el-table-column prop="rank" label="排名" width="80" />
          <el-table-column prop="title" label="标题" min-width="300" />
          <el-table-column prop="category" label="分类" width="120" />
          <el-table-column prop="views" label="浏览量" width="100" />
          <el-table-column prop="comments" label="评论数" width="100" />
        </el-table>
      </el-card>

      <el-card class="chart-card" shadow="hover">
        <template #header>
          <span>用户活跃度</span>
        </template>
        <ChartComponent
          type="bar"
          :x-axis="userActivityData.xAxis"
          :series="userActivityData.series"
          :height="300"
        />
      </el-card>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import ChartComponent from '@/components/ChartComponent.vue'
import { Download, Refresh, View, ChatLineRound, User, Document } from '@element-plus/icons-vue'

interface HotContentItem {
  rank: number
  title: string
  category: string
  views: number
  comments: number
  publishTime: string
}

const timeRange = ref<Date[]>([])
const totalViews = ref(123456)
const totalComments = ref(9876)
const totalUsers = ref(1234)
const totalContents = ref(567)

const visitTrendData = ref<{ xAxis: string[]; series: number[] }>({ xAxis: [], series: [] })
const categoryDistributionData = ref<{ series: Array<{ value: number; name: string }> }>({
  series: []
})
const userActivityData = ref<{ xAxis: string[]; series: number[] }>({ xAxis: [], series: [] })
const hotContentList = ref<HotContentItem[]>([])

const generateVisitTrendData = () => {
  const xAxis: string[] = []
  const series: number[] = []
  const today = new Date()
  for (let i = 29; i >= 0; i--) {
    const date = new Date(today)
    date.setDate(today.getDate() - i)
    xAxis.push(`${date.getMonth() + 1}/${date.getDate()}`)
    series.push(Math.floor(Math.random() * 5000) + 1000)
  }
  visitTrendData.value = { xAxis, series }
}

const generateCategoryDistributionData = () => {
  categoryDistributionData.value = {
    series: [
      { value: 35, name: '技术文档' },
      { value: 25, name: '博客文章' },
      { value: 20, name: '新闻资讯' },
      { value: 15, name: '教程指南' },
      { value: 5, name: '其他' }
    ]
  }
}

const generateUserActivityData = () => {
  const xAxis = ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
  const series = Array.from({ length: 7 }, () => Math.floor(Math.random() * 2000) + 500)
  userActivityData.value = { xAxis, series }
}

const generateHotContentData = () => {
  const categories = ['技术文档', '博客文章', '新闻资讯', '教程指南']
  hotContentList.value = Array.from({ length: 10 }, (_, i) => ({
    rank: i + 1,
    title: `热门内容 ${i + 1} - Vue 3 实战技巧分享`,
    category: categories[Math.floor(Math.random() * categories.length)],
    views: Math.floor(Math.random() * 10000) + 1000,
    comments: Math.floor(Math.random() * 100) + 10,
    publishTime: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000)
      .toISOString()
      .slice(0, 19)
      .replace('T', ' ')
  }))
}

const handleQuery = () => {
  generateVisitTrendData()
  generateCategoryDistributionData()
  generateUserActivityData()
  generateHotContentData()
}

const resetTimeRange = () => {
  const end = new Date()
  const start = new Date()
  start.setDate(end.getDate() - 30)
  timeRange.value = [start, end]
  handleQuery()
}

const handleExportReport = () => {
  console.log('导出报告')
}

const handleRefreshData = () => {
  handleQuery()
}

onMounted(() => {
  resetTimeRange()
})
</script>

<style scoped lang="scss">
@use '@/styles/variables.scss' as *;

.statistics-view {
  padding: 20px;

  .page-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;

    .page-title {
      font-size: 24px;
      font-weight: 600;
      color: $text-color-primary;
      margin: 0;
    }

    .page-actions {
      display: flex;
      gap: 12px;
    }
  }

  .time-range {
    margin-bottom: 20px;
  }

  .stats-cards {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;
    margin-bottom: 20px;

    .stat-card {
      .stat-content {
        display: flex;
        align-items: center;
        justify-content: space-between;

        .stat-value {
          font-size: 28px;
          font-weight: 600;
          color: $text-color-primary;
          margin: 0 0 4px 0;
        }

        .stat-label {
          font-size: 14px;
          color: $text-color-secondary;
          margin: 0;
        }
      }

      .stat-icon {
        width: 48px;
        height: 48px;
        border-radius: 8px;
        display: flex;
        align-items: center;
        justify-content: center;

        &.view-icon {
          background: rgba(64, 158, 255, 0.1);
          color: #409eff;
        }
        &.comment-icon {
          background: rgba(230, 162, 60, 0.1);
          color: #e6a23c;
        }
        &.user-icon {
          background: rgba(103, 194, 58, 0.1);
          color: #67c23a;
        }
        &.content-icon {
          background: rgba(144, 147, 153, 0.1);
          color: #909399;
        }
      }

      .stat-footer {
        margin-top: 12px;
        font-size: 12px;

        .stat-change.positive {
          color: #67c23a;
        }
        .stat-time {
          color: $text-color-secondary;
          margin-left: 8px;
        }
      }
    }
  }

  .charts-section {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;

    .chart-card.wide {
      grid-column: span 2;
    }
  }
}

@media (max-width: 1200px) {
  .statistics-view {
    .stats-cards {
      grid-template-columns: repeat(2, 1fr);
    }
    .charts-section {
      grid-template-columns: 1fr;
    }
  }
}
</style>
