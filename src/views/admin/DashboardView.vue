<template>
  <div class="dashboard">
    <div class="dashboard-header">
      <div class="welcome-section">
        <div class="welcome-content">
          <h1 class="welcome-title">
            <span class="greeting">{{ getGreeting }}，</span>
            <span class="username">{{ userName }}</span>
          </h1>
          <p class="welcome-subtitle">欢迎回到 EnterpriseOS 管理控制台</p>
        </div>
        <div class="quick-actions">
          <el-button type="primary" @click="handleAddContent">
            <el-icon><Plus /></el-icon>
            新建内容
          </el-button>
          <el-button @click="handleViewReports">
            <el-icon><DataLine /></el-icon>
            查看报告
          </el-button>
        </div>
      </div>
    </div>

    <div class="stats-grid">
      <div v-for="stat in stats" :key="stat.key" class="stat-card">
        <div class="stat-header">
          <div class="stat-icon" :style="{ background: stat.gradient }">
            <el-icon :size="22">
              <User v-if="stat.key === 'users'" />
              <Document v-else-if="stat.key === 'content'" />
              <ChatDotRound v-else-if="stat.key === 'comments'" />
              <View v-else />
            </el-icon>
          </div>
          <div class="stat-trend" :class="stat.trend > 0 ? 'positive' : 'negative'">
            <el-icon :size="12">
              <Top v-if="stat.trend > 0" />
              <Bottom v-else />
            </el-icon>
            <span>{{ Math.abs(stat.trend) }}%</span>
          </div>
        </div>
        <div class="stat-body">
          <div class="stat-value">{{ formatNumber(stat.value) }}</div>
          <div class="stat-label">{{ stat.label }}</div>
        </div>
        <div class="stat-sparkline">
          <svg viewBox="0 0 100 30" preserveAspectRatio="none">
            <polyline
              :points="stat.sparkline"
              fill="none"
              :stroke="stat.color"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>

    <div class="content-grid">
      <div class="chart-section wide">
        <el-card class="chart-card" shadow="hover">
          <template #header>
            <div class="card-header">
              <div class="card-title">
                <h3>访问趋势</h3>
                <span class="card-subtitle">最近30天数据概览</span>
              </div>
              <div class="card-actions">
                <el-radio-group v-model="chartPeriod" size="small">
                  <el-radio-button value="7">7天</el-radio-button>
                  <el-radio-button value="30">30天</el-radio-button>
                  <el-radio-button value="90">90天</el-radio-button>
                </el-radio-group>
              </div>
            </div>
          </template>
          <ChartComponent
            type="line"
            :x-axis="visitChartData.xAxis"
            :series="visitChartData.series"
            :height="320"
          />
        </el-card>
      </div>

      <div class="chart-section">
        <el-card class="chart-card" shadow="hover">
          <template #header>
            <div class="card-header">
              <div class="card-title">
                <h3>内容分类</h3>
                <span class="card-subtitle">按类型分布</span>
              </div>
            </div>
          </template>
          <ChartComponent type="pie" :series="categoryData.series" :height="280" />
        </el-card>
      </div>

      <div class="chart-section">
        <el-card class="activity-card" shadow="hover">
          <template #header>
            <div class="card-header">
              <div class="card-title">
                <h3>最近动态</h3>
                <span class="card-subtitle">实时活动记录</span>
              </div>
              <el-button link type="primary" size="small" @click="handleViewAllActivity">
                查看全部
              </el-button>
            </div>
          </template>
          <div class="activity-list">
            <div v-for="(activity, index) in activities" :key="index" class="activity-item">
              <div class="activity-icon" :class="activity.type">
                <el-icon :size="16">
                  <CircleCheck v-if="activity.icon === 'CircleCheck'" />
                  <ChatDotRound v-else-if="activity.icon === 'ChatDotRound'" />
                  <User v-else-if="activity.icon === 'User'" />
                  <Setting v-else />
                </el-icon>
              </div>
              <div class="activity-content">
                <div class="activity-title">{{ activity.title }}</div>
                <div class="activity-meta">
                  <span class="activity-user">{{ activity.user }}</span>
                  <span class="activity-time">{{ activity.time }}</span>
                </div>
              </div>
            </div>
          </div>
        </el-card>
      </div>

      <div class="chart-section">
        <el-card class="ranking-card" shadow="hover">
          <template #header>
            <div class="card-header">
              <div class="card-title">
                <h3>热门内容</h3>
                <span class="card-subtitle">浏览量排行</span>
              </div>
            </div>
          </template>
          <div class="ranking-list">
            <div v-for="(item, index) in rankingList" :key="index" class="ranking-item">
              <div class="ranking-badge" :class="{ top: index < 3 }">{{ index + 1 }}</div>
              <div class="ranking-content">
                <div class="ranking-title">{{ item.title }}</div>
                <div class="ranking-meta">
                  <span class="ranking-views">{{ formatNumber(item.views) }} 浏览</span>
                  <span class="ranking-category">{{ item.category }}</span>
                </div>
              </div>
              <div class="ranking-trend">
                <el-icon :size="14" :class="item.trend > 0 ? 'up' : 'down'">
                  <Top v-if="item.trend > 0" />
                  <Bottom v-else />
                </el-icon>
              </div>
            </div>
          </div>
        </el-card>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import ChartComponent from '@/components/ChartComponent.vue'
import { useUserStore } from '@/stores/modules/user'
import {
  Plus,
  DataLine,
  User,
  Document,
  ChatDotRound,
  View,
  Top,
  Bottom,
  CircleCheck,
  Setting
} from '@element-plus/icons-vue'

const router = useRouter()
const userStore = useUserStore()

const userName = computed(() => userStore.getUserInfo?.nickname || '管理员')
const chartPeriod = ref('30')

const getGreeting = computed(() => {
  const hour = new Date().getHours()
  if (hour < 6) return '凌晨好'
  if (hour < 9) return '早上好'
  if (hour < 12) return '上午好'
  if (hour < 14) return '中午好'
  if (hour < 17) return '下午好'
  if (hour < 19) return '傍晚好'
  return '晚上好'
})

interface StatItem {
  key: string
  label: string
  value: number
  trend: number
  color: string
  gradient: string
  sparkline: string
}

const stats = ref<StatItem[]>([
  {
    key: 'users',
    label: '活跃用户',
    value: 12847,
    trend: 12.5,
    color: '#3b82f6',
    gradient: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
    sparkline: ''
  },
  {
    key: 'content',
    label: '内容总数',
    value: 45892,
    trend: 8.3,
    color: '#22c55e',
    gradient: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
    sparkline: ''
  },
  {
    key: 'comments',
    label: '评论互动',
    value: 89234,
    trend: -2.1,
    color: '#f59e0b',
    gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
    sparkline: ''
  },
  {
    key: 'views',
    label: '页面浏览',
    value: 892456,
    trend: 18.7,
    color: '#8b5cf6',
    gradient: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
    sparkline: ''
  }
])

const visitChartData = ref<{ xAxis: string[]; series: number[] }>({ xAxis: [], series: [] })
const categoryData = ref<{ series: Array<{ value: number; name: string }> }>({ series: [] })

interface ActivityItem {
  title: string
  user: string
  time: string
  type: string
  icon: string
}

const activities = ref<ActivityItem[]>([
  {
    title: '发布了新文章「Vue 3 最佳实践」',
    user: '张三',
    time: '5分钟前',
    type: 'success',
    icon: 'CircleCheck'
  },
  {
    title: '评论了「系统架构设计」',
    user: '李四',
    time: '15分钟前',
    type: 'info',
    icon: 'ChatDotRound'
  },
  { title: '创建了新用户账号', user: '管理员', time: '1小时前', type: 'warning', icon: 'User' },
  { title: '更新了系统配置', user: '管理员', time: '2小时前', type: 'primary', icon: 'Setting' },
  {
    title: '审核通过了内容发布',
    user: '王五',
    time: '3小时前',
    type: 'success',
    icon: 'CircleCheck'
  }
])

interface RankingItem {
  title: string
  views: number
  category: string
  trend: number
}

const rankingList = ref<RankingItem[]>([
  { title: 'Vue 3 Composition API 完全指南', views: 45892, category: '技术文档', trend: 15 },
  { title: '企业级微服务架构设计', views: 38274, category: '架构设计', trend: 8 },
  { title: 'TypeScript 高级类型技巧', views: 29847, category: '技术文档', trend: 22 },
  { title: '前端性能优化实践', views: 24563, category: '性能优化', trend: -5 },
  { title: 'Git 工作流程最佳实践', views: 19847, category: '工具使用', trend: 12 }
])

function formatNumber(num: number): string {
  if (num >= 10000) {
    return (num / 10000).toFixed(1) + 'w'
  }
  return num.toLocaleString()
}

function generateSparkline(): string {
  const points: string[] = []
  for (let i = 0; i < 10; i++) {
    const x = i * 11.1
    const y = 30 - Math.random() * 25
    points.push(`${x},${y}`)
  }
  return points.join(' ')
}

function generateVisitData() {
  const xAxis: string[] = []
  const series: number[] = []
  const days = parseInt(chartPeriod.value)
  const today = new Date()

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(today)
    date.setDate(today.getDate() - i)
    xAxis.push(`${date.getMonth() + 1}/${date.getDate()}`)
    series.push(Math.floor(Math.random() * 5000) + 2000)
  }

  visitChartData.value = { xAxis, series }
}

function generateCategoryData() {
  categoryData.value = {
    series: [
      { value: 35, name: '技术文档' },
      { value: 25, name: '博客文章' },
      { value: 20, name: '新闻资讯' },
      { value: 15, name: '教程指南' },
      { value: 5, name: '其他' }
    ]
  }
}

function handleAddContent() {
  router.push('/admin/content/add')
}

function handleViewReports() {
  router.push('/admin/statistics')
}

function handleViewAllActivity() {
  router.push('/admin/system/log')
}

onMounted(() => {
  stats.value.forEach(stat => {
    stat.sparkline = generateSparkline()
  })
  generateVisitData()
  generateCategoryData()
})
</script>

<style scoped lang="scss">
@use '@/styles/variables.scss' as *;

.dashboard {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #e4e7eb 100%);
  padding: $spacing-xl;
}

.dashboard-header {
  margin-bottom: $spacing-6;
}

.welcome-section {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  background: linear-gradient(135deg, $primary-color 0%, $primary-dark 100%);
  border-radius: $border-radius-lg;
  padding: $spacing-8;
  color: #fff;
  box-shadow: 0 15px 35px rgba(39, 169, 226, 0.3);

  @media (max-width: $breakpoint-md) {
    flex-direction: column;
    gap: $spacing-4;
  }
}

.welcome-content {
  flex: 1;
}

.welcome-title {
  font-size: $font-size-4xl;
  font-weight: $font-weight-bold;
  margin: 0 0 $spacing-2 0;
  line-height: 1.2;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);

  .greeting {
    opacity: 0.9;
  }

  .username {
    background: linear-gradient(135deg, #fff 0%, rgba(255, 255, 255, 0.8) 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    font-weight: $font-weight-bold;
  }
}

.welcome-subtitle {
  font-size: $font-size-base;
  margin: 0;
  opacity: 0.9;
}

.quick-actions {
  display: flex;
  gap: $spacing-3;

  @media (max-width: $breakpoint-md) {
    margin-top: $spacing-4;
  }

  .el-button {
    border-radius: $border-radius-base;
    transition: all 0.3s ease;

    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(255, 255, 255, 0.3);
    }

    &--primary {
      background: rgba(255, 255, 255, 0.2);
      border: 1px solid rgba(255, 255, 255, 0.3);
      color: #fff;

      &:hover {
        background: rgba(255, 255, 255, 0.3);
        box-shadow: 0 6px 16px rgba(255, 255, 255, 0.4);
      }
    }

    &--default {
      background: rgba(255, 255, 255, 0.1);
      border: 1px solid rgba(255, 255, 255, 0.2);
      color: #fff;

      &:hover {
        background: rgba(255, 255, 255, 0.2);
        box-shadow: 0 4px 12px rgba(255, 255, 255, 0.3);
      }
    }
  }
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: $spacing-5;
  margin-bottom: $spacing-6;

  @media (max-width: $breakpoint-xl) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: $breakpoint-md) {
    grid-template-columns: 1fr;
  }
}

.stat-card {
  background: $bg-color;
  border-radius: $border-radius-lg;
  padding: $spacing-5;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;

  &:hover {
    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.15);
    transform: translateY(-5px);
  }

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: linear-gradient(90deg, $primary-color, $primary-dark);
  }
}

.stat-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: $spacing-4;
}

.stat-icon {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transition: all 0.3s ease;

  &:hover {
    transform: scale(1.1);
    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.2);
  }
}

.stat-trend {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: $spacing-1 $spacing-2;
  border-radius: $border-radius-sm;
  font-size: $font-size-xs;
  font-weight: $font-weight-medium;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-1px);
  }

  &.positive {
    background: rgba($success, 0.1);
    color: $success;
    box-shadow: 0 2px 8px rgba(103, 194, 58, 0.2);
  }

  &.negative {
    background: rgba($danger, 0.1);
    color: $danger;
    box-shadow: 0 2px 8px rgba(245, 108, 108, 0.2);
  }
}

.stat-body {
  position: relative;
  z-index: 1;
}

.stat-value {
  font-size: $font-size-3xl;
  font-weight: $font-weight-bold;
  color: $text-primary;
  line-height: 1.2;
  margin-bottom: $spacing-1;
  transition: all 0.3s ease;

  &:hover {
    transform: scale(1.05);
  }
}

.stat-label {
  font-size: $font-size-sm;
  color: $text-secondary;
  font-weight: $font-weight-medium;
}

.stat-sparkline {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 40px;
  opacity: 0.3;

  svg {
    width: 100%;
    height: 100%;

    polyline {
      transition: all 0.3s ease;

      &:hover {
        stroke-width: 3;
        opacity: 0.8;
      }
    }
  }
}

.content-grid {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: $spacing-5;

  @media (max-width: $breakpoint-xl) {
    .chart-section {
      grid-column: span 12;
    }
  }
}

.chart-section {
  grid-column: span 6;

  &.wide {
    grid-column: span 12;
  }
}

.chart-card {
  height: 100%;
  border-radius: $border-radius-lg;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;

  &:hover {
    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.15);
  }

  :deep(.el-card__header) {
    padding: $spacing-5 $spacing-6;
    background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
    border-bottom: 1px solid $border-light;
  }

  :deep(.el-card__body) {
    padding: $spacing-6;
    background: $bg-color;
  }
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-title {
  h3 {
    font-size: $font-size-lg;
    font-weight: $font-weight-semibold;
    color: $text-primary;
    margin: 0 0 $spacing-1 0;
  }

  .card-subtitle {
    font-size: $font-size-xs;
    color: $text-tertiary;
  }
}

.card-actions {
  .el-radio-group {
    .el-radio-button {
      border-radius: $border-radius-base;
      transition: all 0.3s ease;

      &:hover {
        transform: translateY(-1px);
      }

      &.is-active {
        .el-radio-button__inner {
          background: linear-gradient(135deg, $primary-color 0%, $primary-dark 100%);
          border-color: $primary-color;
        }
      }
    }
  }
}

.activity-card {
  :deep(.el-card__body) {
    padding: $spacing-4 $spacing-6;
  }
}

.activity-list {
  display: flex;
  flex-direction: column;
  gap: $spacing-3;
}

.activity-item {
  display: flex;
  align-items: flex-start;
  gap: $spacing-3;
  padding: $spacing-3;
  border-radius: $border-radius-md;
  transition: all 0.3s ease;
  background: rgba(255, 255, 255, 0.8);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);

  &:hover {
    background: $bg-hover;
    transform: translateX(5px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  }
}

.activity-icon {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

  &:hover {
    transform: scale(1.1);
  }

  &.success {
    background: rgba($success, 0.1);
    color: $success;
    box-shadow: 0 2px 8px rgba(103, 194, 58, 0.2);
  }
  &.info {
    background: rgba($info, 0.1);
    color: $info;
    box-shadow: 0 2px 8px rgba(144, 147, 153, 0.2);
  }
  &.warning {
    background: rgba($warning, 0.1);
    color: $warning;
    box-shadow: 0 2px 8px rgba(230, 162, 60, 0.2);
  }
  &.primary {
    background: rgba($primary-500, 0.1);
    color: $primary-500;
    box-shadow: 0 2px 8px rgba(39, 169, 226, 0.2);
  }
}

.activity-content {
  flex: 1;
  min-width: 0;
}

.activity-title {
  font-size: $font-size-sm;
  color: $text-primary;
  margin-bottom: $spacing-1;
  font-weight: $font-weight-medium;
}

.activity-meta {
  display: flex;
  gap: $spacing-3;
  font-size: $font-size-xs;
  color: $text-tertiary;
}

.ranking-card {
  :deep(.el-card__body) {
    padding: $spacing-4 $spacing-6;
  }
}

.ranking-list {
  display: flex;
  flex-direction: column;
  gap: $spacing-3;
}

.ranking-item {
  display: flex;
  align-items: center;
  gap: $spacing-3;
  padding: $spacing-3;
  border-radius: $border-radius-md;
  transition: all 0.3s ease;
  background: rgba(255, 255, 255, 0.8);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);

  &:hover {
    background: $bg-hover;
    transform: translateX(5px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  }
}

.ranking-badge {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: $font-size-xs;
  font-weight: $font-weight-semibold;
  background: $gray-100;
  color: $text-secondary;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;

  &:hover {
    transform: scale(1.1);
  }

  &.top {
    background: linear-gradient(135deg, $primary-500 0%, $primary-600 100%);
    color: #fff;
    box-shadow: 0 4px 12px rgba(39, 169, 226, 0.3);
  }
}

.ranking-content {
  flex: 1;
  min-width: 0;
}

.ranking-title {
  font-size: $font-size-sm;
  color: $text-primary;
  margin-bottom: 2px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  font-weight: $font-weight-medium;
}

.ranking-meta {
  display: flex;
  gap: $spacing-3;
  font-size: $font-size-xs;
  color: $text-tertiary;
}

.ranking-trend {
  .up {
    color: $success;
    transition: all 0.3s ease;

    &:hover {
      transform: translateY(-2px);
    }
  }
  .down {
    color: $danger;
    transition: all 0.3s ease;

    &:hover {
      transform: translateY(2px);
    }
  }
}

/* 图表容器样式 */
.chart-container {
  .el-card {
    border-radius: $border-radius-lg;
    overflow: hidden;
  }
}

/* 响应式设计 */
@media (max-width: $breakpoint-lg) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .chart-section {
    grid-column: span 12;
  }
}

@media (max-width: $breakpoint-md) {
  .dashboard {
    padding: $spacing-md;
  }

  .welcome-section {
    padding: $spacing-6;
  }

  .welcome-title {
    font-size: $font-size-2xl;
  }

  .stats-grid {
    grid-template-columns: 1fr;
    gap: $spacing-4;
  }

  .stat-card {
    padding: $spacing-4;
  }

  .quick-actions {
    flex-direction: column;
    gap: $spacing-2;
  }

  .content-grid {
    gap: $spacing-4;
  }
}

@media (max-width: $breakpoint-sm) {
  .dashboard {
    padding: $spacing-sm;
  }

  .welcome-section {
    padding: $spacing-4;
  }

  .welcome-title {
    font-size: $font-size-xl;
  }

  .stat-card {
    padding: $spacing-3;
  }

  .stat-value {
    font-size: $font-size-2xl;
  }

  .chart-card {
    :deep(.el-card__header) {
      padding: $spacing-3 $spacing-4;
    }

    :deep(.el-card__body) {
      padding: $spacing-4;
    }
  }
}
</style>
