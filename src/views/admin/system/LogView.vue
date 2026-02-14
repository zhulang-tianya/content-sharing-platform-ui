<template>
  <div class="log-view">
    <!-- 页面标题 -->
    <div class="page-header">
      <h2 class="page-title">操作日志</h2>
      <div class="header-actions">
        <el-button type="warning" @click="handleClearLogs">
          <el-icon><Delete /></el-icon>
          清理日志
        </el-button>
        <el-button type="info" @click="handleViewStatistics">
          <el-icon><DataAnalysis /></el-icon>
          统计分析
        </el-button>
        <el-button type="primary" @click="handleExportLog">
          <el-icon><Download /></el-icon>
          导出日志
        </el-button>
      </div>
    </div>

    <!-- 筛选条件 -->
    <el-card class="filter-card" shadow="hover">
      <el-form :inline="true" :model="filterForm" class="filter-form">
        <el-form-item label="操作用户">
          <el-input v-model="filterForm.username" placeholder="请输入操作用户" clearable />
        </el-form-item>
        <el-form-item label="操作类型">
          <el-select v-model="filterForm.operationType" placeholder="请选择操作类型" clearable>
            <el-option label="新增" value="add" />
            <el-option label="编辑" value="edit" />
            <el-option label="删除" value="delete" />
            <el-option label="查询" value="query" />
            <el-option label="登录" value="login" />
            <el-option label="登出" value="logout" />
          </el-select>
        </el-form-item>
        <el-form-item label="操作模块">
          <el-input v-model="filterForm.module" placeholder="请输入操作模块" clearable />
        </el-form-item>
        <el-form-item label="操作时间">
          <el-date-picker
            v-model="filterForm.operationTime"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            value-format="YYYY-MM-DD"
          />
        </el-form-item>
        <el-form-item label="操作结果">
          <el-select v-model="filterForm.result" placeholder="请选择操作结果" clearable>
            <el-option label="成功" value="success" />
            <el-option label="失败" value="failure" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">
            <el-icon><Search /></el-icon>
            搜索
          </el-button>
          <el-button @click="handleReset">
            <el-icon><RefreshRight /></el-icon>
            重置
          </el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <!-- 日志列表 -->
    <el-card class="log-card" shadow="hover">
      <el-table :data="logList" style="width: 100%">
        <el-table-column type="selection" width="55" />
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="username" label="操作用户" width="120" />
        <el-table-column prop="operationType" label="操作类型" width="120">
          <template #default="scope">
            <el-tag :type="getOperationTypeTagType(scope.row.operationType)">
              {{ getOperationTypeName(scope.row.operationType) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="module" label="操作模块" width="150" />
        <el-table-column prop="operation" label="操作内容" min-width="200" />
        <el-table-column prop="result" label="操作结果" width="100">
          <template #default="scope">
            <el-tag :type="scope.row.result === 'success' ? 'success' : 'danger'">
              {{ scope.row.result === 'success' ? '成功' : '失败' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="ipAddress" label="IP地址" width="150" />
        <el-table-column prop="userAgent" label="用户代理" min-width="200" show-overflow-tooltip />
        <el-table-column prop="operationTime" label="操作时间" width="180" />
        <el-table-column label="操作" width="180" fixed="right">
          <template #default="scope">
            <div class="action-buttons">
              <el-dropdown class="action-dropdown">
                <el-button size="small" class="action-btn">
                  操作
                  <el-icon class="el-icon--right"><ArrowDown /></el-icon>
                </el-button>
                <template #dropdown>
                  <el-dropdown-menu>
                    <el-dropdown-item @click="handleViewLog(scope.row)">
                      <el-icon><View /></el-icon>
                      查看详情
                    </el-dropdown-item>
                    <el-dropdown-item @click="handleCopyLog(scope.row.id)">
                      <el-icon><DocumentCopy /></el-icon>
                      复制日志
                    </el-dropdown-item>
                  </el-dropdown-menu>
                </template>
              </el-dropdown>
            </div>
          </template>
        </el-table-column>
      </el-table>

      <!-- 分页 -->
      <div class="pagination-container">
        <el-pagination
          v-model:current-page="pagination.currentPage"
          v-model:page-size="pagination.pageSize"
          :page-sizes="[10, 20, 50, 100]"
          layout="total, sizes, prev, pager, next, jumper"
          :total="pagination.total"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
    </el-card>

    <!-- 日志详情对话框 -->
    <el-dialog v-model="logDetailDialogVisible" title="日志详情" width="800px">
      <div class="log-detail">
        <el-descriptions :column="2" border>
          <el-descriptions-item label="日志ID">{{ currentLog.id }}</el-descriptions-item>
          <el-descriptions-item label="操作用户">{{ currentLog.username }}</el-descriptions-item>
          <el-descriptions-item label="操作类型">
            {{ getOperationTypeName(currentLog.operationType) }}
          </el-descriptions-item>
          <el-descriptions-item label="操作模块">{{ currentLog.module }}</el-descriptions-item>
          <el-descriptions-item label="操作内容" :span="2">
            {{ currentLog.operation }}
          </el-descriptions-item>
          <el-descriptions-item label="操作结果">
            {{ currentLog.result === 'success' ? '成功' : '失败' }}
          </el-descriptions-item>
          <el-descriptions-item label="错误信息">
            {{ currentLog.errorMessage || '-' }}
          </el-descriptions-item>
          <el-descriptions-item label="IP地址">{{ currentLog.ipAddress }}</el-descriptions-item>
          <el-descriptions-item label="操作时间">
            {{ currentLog.operationTime }}
          </el-descriptions-item>
          <el-descriptions-item label="用户代理" :span="2">
            {{ currentLog.userAgent }}
          </el-descriptions-item>
          <el-descriptions-item label="请求参数" :span="2">
            <el-popover placement="top" width="600" trigger="click">
              <template #reference>
                <el-button type="primary" size="small">查看请求参数</el-button>
              </template>
              <pre class="json-pre">{{ JSON.stringify(currentLog.requestParams, null, 2) }}</pre>
            </el-popover>
          </el-descriptions-item>
          <el-descriptions-item label="响应数据" :span="2">
            <el-popover placement="top" width="600" trigger="click">
              <template #reference>
                <el-button type="primary" size="small">查看响应数据</el-button>
              </template>
              <pre class="json-pre">{{ JSON.stringify(currentLog.responseData, null, 2) }}</pre>
            </el-popover>
          </el-descriptions-item>
        </el-descriptions>
      </div>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="logDetailDialogVisible = false">关闭</el-button>
        </span>
      </template>
    </el-dialog>

    <!-- 统计分析对话框 -->
    <el-dialog v-model="statisticsDialogVisible" title="操作日志统计分析" width="900px">
      <el-row :gutter="20">
        <el-col :span="12">
          <el-card shadow="hover">
            <template #header>
              <span>操作类型分布</span>
            </template>
            <div ref="operationChartRef" style="height: 280px" />
          </el-card>
        </el-col>
        <el-col :span="12">
          <el-card shadow="hover">
            <template #header>
              <span>操作趋势（近7天）</span>
            </template>
            <div ref="trendChartRef" style="height: 280px" />
          </el-card>
        </el-col>
      </el-row>
      <el-row :gutter="20" style="margin-top: 20px">
        <el-col :span="24">
          <el-card shadow="hover">
            <template #header>
              <span>操作用户排行 TOP 5</span>
            </template>
            <el-table :data="userRankData" style="width: 100%">
              <el-table-column type="index" label="排名" width="80" />
              <el-table-column prop="username" label="用户名" />
              <el-table-column prop="operationCount" label="操作次数" sortable />
              <el-table-column prop="successRate" label="成功率">
                <template #default="scope">
                  <el-tag
                    :type="
                      scope.row.successRate >= 90
                        ? 'success'
                        : scope.row.successRate >= 70
                          ? 'warning'
                          : 'danger'
                    "
                  >
                    {{ scope.row.successRate }}%
                  </el-tag>
                </template>
              </el-table-column>
              <el-table-column prop="lastOperation" label="最后操作时间" />
            </el-table>
          </el-card>
        </el-col>
      </el-row>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, nextTick } from 'vue'
import {
  Search,
  RefreshRight,
  Delete,
  Download,
  DataAnalysis,
  View,
  DocumentCopy
} from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import * as echarts from 'echarts'

// 响应式数据
const filterForm = reactive({
  username: '',
  operationType: '',
  module: '',
  operationTime: [],
  result: ''
})

const pagination = reactive({
  currentPage: 1,
  pageSize: 10,
  total: 100
})

// 日志接口定义
interface LogItem {
  id: string
  username: string
  operationType: string
  module: string
  operation: string
  result: string
  errorMessage: string
  ipAddress: string
  operationTime: string
  userAgent: string
  requestParams: any
  responseData: any
}

const logList = ref<LogItem[]>([])
const logDetailDialogVisible = ref(false)
const currentLog = ref<LogItem>({
  id: '',
  username: '',
  operationType: '',
  module: '',
  operation: '',
  result: '',
  errorMessage: '',
  ipAddress: '',
  operationTime: '',
  userAgent: '',
  requestParams: {},
  responseData: {}
})

// 统计分析相关
const statisticsDialogVisible = ref(false)
const operationChartRef = ref(null)
const trendChartRef = ref(null)
const userRankData = ref([])

// 获取操作类型标签类型
const getOperationTypeTagType = operationType => {
  const typeMap = {
    add: 'success',
    edit: 'warning',
    delete: 'danger',
    query: 'info',
    login: 'primary',
    logout: 'default'
  }
  return typeMap[operationType] || 'default'
}

// 获取操作类型名称
const getOperationTypeName = operationType => {
  const nameMap = {
    add: '新增',
    edit: '编辑',
    delete: '删除',
    query: '查询',
    login: '登录',
    logout: '登出'
  }
  return nameMap[operationType] || operationType
}

// 加载日志列表
const loadLogList = async () => {
  try {
    // 实际项目中这里会调用API获取日志数据
    // const response = await request.get('/log/list', {
    //   params: {
    //     page: pagination.currentPage,
    //     pageSize: pagination.pageSize,
    //     ...filterForm
    //   }
    // })
    // logList.value = response.data.list
    // pagination.total = response.data.total

    // 模拟数据
    logList.value = [
      {
        id: '1',
        username: 'admin',
        operationType: 'login',
        module: '认证模块',
        operation: '用户登录',
        result: 'success',
        errorMessage: '',
        ipAddress: '127.0.0.1',
        userAgent:
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        operationTime: '2026-02-08 14:30:00',
        requestParams: {
          username: 'admin',
          password: '******'
        },
        responseData: {
          code: 200,
          message: '登录成功',
          data: {
            token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
            userInfo: {
              id: '1',
              username: 'admin',
              name: '管理员'
            }
          }
        }
      },
      {
        id: '2',
        username: 'admin',
        operationType: 'add',
        module: '用户管理',
        operation: '新增用户',
        result: 'success',
        errorMessage: '',
        ipAddress: '127.0.0.1',
        userAgent:
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        operationTime: '2026-02-08 14:35:00',
        requestParams: {
          username: 'user1',
          name: '用户1',
          email: 'user1@example.com',
          password: '******',
          role: 'user'
        },
        responseData: {
          code: 200,
          message: '新增用户成功',
          data: {
            id: '2',
            username: 'user1'
          }
        }
      },
      {
        id: '3',
        username: 'admin',
        operationType: 'edit',
        module: '角色管理',
        operation: '编辑角色权限',
        result: 'success',
        errorMessage: '',
        ipAddress: '127.0.0.1',
        userAgent:
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        operationTime: '2026-02-08 14:40:00',
        requestParams: {
          id: '2',
          name: '系统管理员',
          permissions: [
            'system:user:list',
            'system:user:add',
            'system:user:edit',
            'system:user:delete'
          ]
        },
        responseData: {
          code: 200,
          message: '编辑角色成功',
          data: {
            id: '2',
            name: '系统管理员'
          }
        }
      },
      {
        id: '4',
        username: 'user1',
        operationType: 'query',
        module: '内容管理',
        operation: '查询内容列表',
        result: 'success',
        errorMessage: '',
        ipAddress: '127.0.0.1',
        userAgent:
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        operationTime: '2026-02-08 14:45:00',
        requestParams: {
          page: 1,
          pageSize: 10,
          keyword: ''
        },
        responseData: {
          code: 200,
          message: '查询成功',
          data: {
            list: [],
            total: 0
          }
        }
      },
      {
        id: '5',
        username: 'admin',
        operationType: 'delete',
        module: '菜单管理',
        operation: '删除菜单',
        result: 'failure',
        errorMessage: '菜单存在子菜单，无法删除',
        ipAddress: '127.0.0.1',
        userAgent:
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        operationTime: '2026-02-08 14:50:00',
        requestParams: {
          id: '3'
        },
        responseData: {
          code: 400,
          message: '菜单存在子菜单，无法删除'
        }
      }
    ]
  } catch (_error) {}
}

// 搜索
const handleSearch = () => {
  pagination.currentPage = 1
  loadLogList()
}

// 重置
const handleReset = () => {
  Object.assign(filterForm, {
    username: '',
    operationType: '',
    module: '',
    operationTime: [],
    result: ''
  })
  handleSearch()
}

// 处理查看日志
const handleViewLog = row => {
  currentLog.value = row
  logDetailDialogVisible.value = true
}

// 处理复制日志
const handleCopyLog = id => {
  // 实际项目中这里会复制日志信息到剪贴板
  // 模拟复制成功
  ElMessage.success('日志已复制到剪贴板')
}

// 处理导出日志
const handleExportLog = () => {
  try {
    // 导出为CSV文件
    const headers = [
      'id',
      'username',
      'operation',
      'method',
      'url',
      'ip',
      'status',
      'duration',
      'createTime'
    ]
    const csv = [
      headers.join(','),
      ...logList.value.map(row => headers.map(h => JSON.stringify(row[h] ?? '')).join(','))
    ].join('\n')
    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `操作日志_${new Date().toISOString().split('T')[0]}.csv`
    link.click()
    URL.revokeObjectURL(url)

    ElMessage.success('日志导出成功')
  } catch (_error) {
    ElMessage.error('导出日志失败')
  }
}

// 处理清理日志
const handleClearLogs = async () => {
  try {
    // 实际项目中这里会调用API清理日志
    // await request.delete('/log/clear')

    // 模拟清理成功
    ElMessage.success('日志清理成功')
  } catch (_error) {
    ElMessage.error('清理日志失败')
  }
}

// 处理查看统计分析
const handleViewStatistics = async () => {
  statisticsDialogVisible.value = true
  await nextTick()
  initCharts()
}

// 初始化图表
const initCharts = () => {
  // 操作类型分布图
  const operationChart = echarts.init(operationChartRef.value)
  operationChart.setOption({
    tooltip: { trigger: 'item', formatter: '{b}: {c} ({d}%)' },
    legend: { orient: 'vertical', left: 'left' },
    series: [
      {
        type: 'pie',
        radius: ['40%', '70%'],
        avoidLabelOverlap: false,
        itemStyle: { borderRadius: 10, borderColor: '#fff', borderWidth: 2 },
        label: { show: false, position: 'center' },
        emphasis: {
          label: { show: true, fontSize: 16, fontWeight: 'bold' }
        },
        labelLine: { show: false },
        data: [
          { value: 1048, name: '新增', itemStyle: { color: '#67C23A' } },
          { value: 735, name: '编辑', itemStyle: { color: '#E6A23C' } },
          { value: 580, name: '删除', itemStyle: { color: '#F56C6C' } },
          { value: 484, name: '查询', itemStyle: { color: '#409EFF' } },
          { value: 300, name: '登录', itemStyle: { color: '#909399' } }
        ]
      }
    ]
  })

  // 趋势图
  const trendChart = echarts.init(trendChartRef.value)
  const dates = []
  const values = []
  for (let i = 6; i >= 0; i--) {
    const date = new Date()
    date.setDate(date.getDate() - i)
    dates.push(date.toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' }))
    values.push(Math.floor(Math.random() * 200) + 50)
  }
  trendChart.setOption({
    tooltip: { trigger: 'axis' },
    grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: dates
    },
    yAxis: { type: 'value' },
    series: [
      {
        name: '操作次数',
        type: 'line',
        smooth: true,
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(64, 158, 255, 0.5)' },
            { offset: 1, color: 'rgba(64, 158, 255, 0.1)' }
          ])
        },
        lineStyle: { color: '#409EFF', width: 2 },
        itemStyle: { color: '#409EFF' },
        data: values
      }
    ]
  })

  // 用户排行数据
  userRankData.value = [
    {
      username: 'admin',
      operationCount: 156,
      successRate: 98,
      lastOperation: '2026-02-13 10:30:00'
    },
    {
      username: 'user1',
      operationCount: 89,
      successRate: 95,
      lastOperation: '2026-02-13 09:15:00'
    },
    {
      username: 'user2',
      operationCount: 45,
      successRate: 88,
      lastOperation: '2026-02-12 16:45:00'
    },
    {
      username: 'user3',
      operationCount: 32,
      successRate: 75,
      lastOperation: '2026-02-12 14:20:00'
    },
    { username: 'user4', operationCount: 28, successRate: 92, lastOperation: '2026-02-11 11:00:00' }
  ]
}

// 分页大小变化
const handleSizeChange = size => {
  pagination.pageSize = size
  handleSearch()
}

// 当前页变化
const handleCurrentChange = current => {
  pagination.currentPage = current
  handleSearch()
}

// 初始化
onMounted(() => {
  loadLogList()
})
</script>

<style scoped lang="scss">
// 导入变量
@use '@/styles/variables.scss' as *;

.log-view {
  padding: 20px;
  background-color: #f8fafc;
  min-height: 100vh;

  .page-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 24px;
    padding-bottom: 16px;
    border-bottom: 1px solid #e2e8f0;

    .page-title {
      font-size: 24px;
      font-weight: 600;
      color: #0f172a;
      margin: 0;
    }

    .header-actions {
      display: flex;
      gap: 12px;

      .el-button {
        border-radius: 8px;
        transition: all 0.2s ease;

        &:hover {
          transform: translateY(-1px);
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
        }
      }
    }
  }

  .filter-card {
    margin-bottom: 24px;
    border-radius: 12px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
    transition: box-shadow 0.3s ease;

    &:hover {
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }

    .el-card__body {
      padding: 20px;
    }
  }

  .filter-form {
    display: flex;
    align-items: center;
    gap: 16px;
    flex-wrap: wrap;

    .el-form-item {
      margin-bottom: 0;

      .el-input,
      .el-select,
      .el-date-picker {
        width: 200px;
      }

      .el-button {
        border-radius: 6px;
      }
    }
  }

  .log-card {
    border-radius: 12px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
    transition: box-shadow 0.3s ease;
    overflow: hidden;
    background: #ffffff;

    &:hover {
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }

    .el-card__body {
      padding: 0;
    }

    .el-table {
      border-radius: 12px 12px 0 0;
      overflow: hidden;

      .el-table__header-wrapper {
        background-color: #f8fafc;
        border-bottom: 2px solid #e2e8f0;

        th {
          font-weight: 600;
          color: #334155;
          background-color: #f8fafc !important;
          padding: 16px;
        }
      }

      .el-table__body-wrapper {
        .el-table__row {
          transition: background-color 0.2s ease;

          &:hover {
            background-color: #f1f5f9 !important;
          }
        }

        td {
          padding: 14px 16px;
          vertical-align: middle;
          font-size: 14px;
        }
      }
    }

    .pagination-container {
      display: flex;
      justify-content: flex-end;
      align-items: center;
      padding: 20px;
      border-top: 1px solid #e2e8f0;
      background-color: #ffffff;
      border-radius: 0 0 12px 12px;

      .el-pagination {
        .el-pagination__sizes {
          margin-right: 16px;
        }

        .el-pagination__btn {
          border-radius: 6px;
        }

        .el-pagination__active {
          background-color: #3b82f6;
          border-color: #3b82f6;
        }
      }
    }

    /* 操作按钮样式 */
    .action-buttons {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-direction: row;
      flex-wrap: nowrap;

      .action-btn {
        border-radius: 6px;
        transition: all 0.2s ease;
        min-width: 80px;
        justify-content: center;

        &:hover {
          transform: translateY(-1px);
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
        }
      }

      .action-dropdown {
        .el-dropdown-menu {
          border-radius: 8px;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
          overflow: hidden;

          .el-dropdown-item {
            padding: 10px 16px;
            transition: all 0.2s ease;

            &:hover {
              background-color: #f1f5f9;
              color: #3b82f6;
            }
          }
        }
      }
    }
  }

  .log-detail {
    .json-pre {
      max-height: 300px;
      overflow-y: auto;
      padding: $spacing-md;
      background-color: $light-gray;
      border-radius: $border-radius-base;
      font-family: $font-family-mono;
      font-size: $font-size-small;
    }
  }

  .dialog-footer {
    display: flex;
    justify-content: flex-end;
    gap: $spacing-sm;
  }
}
</style>
