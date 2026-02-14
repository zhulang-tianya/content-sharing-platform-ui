<template>
  <div class="content-view">
    <!-- 页面标题 -->
    <div class="page-header">
      <h2 class="page-title">内容管理</h2>
      <div class="page-actions">
        <el-button type="primary" @click="handleAddContent">
          <el-icon><Plus /></el-icon>
          添加内容
        </el-button>
        <el-button type="success" @click="handleBatchPublish">
          <el-icon><Check /></el-icon>
          批量发布
        </el-button>
        <el-button type="warning" @click="handleBatchUnpublish">
          <el-icon><Close /></el-icon>
          批量下架
        </el-button>
        <el-button type="danger" @click="handleBatchDelete">
          <el-icon><Delete /></el-icon>
          批量删除
        </el-button>
      </div>
    </div>

    <!-- 筛选条件 -->
    <el-card class="filter-card" shadow="hover">
      <el-form :inline="true" :model="searchForm" class="filter-form">
        <el-form-item label="标题">
          <el-input v-model="searchForm.title" placeholder="请输入内容标题" clearable />
        </el-form-item>
        <el-form-item label="分类">
          <el-select
            v-model="searchForm.categoryId"
            placeholder="请选择分类"
            clearable
            popper-append-to-body
          >
            <el-option label="技术文档" value="1" />
            <el-option label="博客文章" value="2" />
            <el-option label="新闻资讯" value="3" />
            <el-option label="教程指南" value="4" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-select
            v-model="searchForm.status"
            placeholder="请选择状态"
            clearable
            popper-append-to-body
          >
            <el-option label="正常" value="1" />
            <el-option label="下架" value="0" />
          </el-select>
        </el-form-item>
        <el-form-item label="发布时间">
          <el-date-picker
            v-model="searchForm.publishTime"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
          />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">
            <el-icon><Search /></el-icon>
            搜索
          </el-button>
          <el-button @click="resetForm">
            <el-icon><RefreshRight /></el-icon>
            重置
          </el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <!-- 内容列表 -->
    <el-card class="content-card" shadow="hover">
      <el-table
        v-loading="loading"
        :data="contentList"
        style="width: 100%"
        @selection-change="handleSelectionChange"
      >
        <el-table-column type="selection" width="55" />
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="title" label="标题" min-width="200">
          <template #default="scope">
            <span class="content-title">{{ scope.row.title }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="categoryName" label="分类" width="120" />
        <el-table-column prop="viewCount" label="浏览量" width="100">
          <template #default="scope">
            <el-tag type="info" size="small">
              {{ scope.row.viewCount }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="commentCount" label="评论数" width="100">
          <template #default="scope">
            <el-tag type="primary" size="small">
              {{ scope.row.commentCount }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="100">
          <template #default="scope">
            <el-tag
              :type="scope.row.status === 1 ? 'success' : 'warning'"
              size="small"
              class="content-status"
            >
              {{ scope.row.status === 1 ? '正常' : '下架' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="180" />
        <el-table-column prop="updateTime" label="更新时间" width="180" />
        <el-table-column label="操作" min-width="200" fixed="right">
          <template #default="scope">
            <div class="action-buttons">
              <el-button
                type="primary"
                size="small"
                class="action-btn"
                @click="handleEdit(scope.row)"
              >
                <el-icon><Edit /></el-icon>
                编辑
              </el-button>
              <el-button
                v-if="scope.row.status === 0"
                type="success"
                size="small"
                class="action-btn"
                @click="handlePublish(scope.row)"
              >
                <el-icon><Check /></el-icon>
                发布
              </el-button>
              <el-button
                v-if="scope.row.status === 1"
                type="warning"
                size="small"
                class="action-btn"
                @click="handleUnpublish(scope.row)"
              >
                <el-icon><Close /></el-icon>
                下架
              </el-button>
              <el-button
                type="danger"
                size="small"
                class="action-btn"
                @click="handleDelete(scope.row)"
              >
                <el-icon><Delete /></el-icon>
                删除
              </el-button>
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
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { Plus, Check, Close, Delete, Search, RefreshRight } from '@element-plus/icons-vue'

interface ContentItem {
  id: number
  title: string
  categoryName: string
  viewCount: number
  commentCount: number
  status: number
  createTime: string
  updateTime: string
}

interface SearchForm {
  title: string
  categoryId: string
  status: string
  publishTime: string[]
  [key: string]: string | string[]
}

const router = useRouter()

const loading = ref(false)
const contentList = ref<ContentItem[]>([])
const selectedRows = ref<ContentItem[]>([])

const searchForm = reactive<SearchForm>({
  title: '',
  categoryId: '',
  status: '',
  publishTime: []
})

// 分页
const pagination = reactive({
  currentPage: 1,
  pageSize: 10,
  total: 0
})

// 生成模拟数据
const generateMockData = () => {
  const data = []
  for (let i = 1; i <= 50; i++) {
    data.push({
      id: i,
      title: `测试内容 ${i}`,
      categoryName: ['技术文档', '博客文章', '新闻资讯', '教程指南'][Math.floor(Math.random() * 4)],
      viewCount: Math.floor(Math.random() * 1000),
      commentCount: Math.floor(Math.random() * 100),
      status: Math.floor(Math.random() * 2),
      createTime: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000)
        .toISOString()
        .slice(0, 19)
        .replace('T', ' '),
      updateTime: new Date(Date.now() - Math.random() * 15 * 24 * 60 * 60 * 1000)
        .toISOString()
        .slice(0, 19)
        .replace('T', ' ')
    })
  }
  return data
}

// 加载内容列表
const loadContentList = async () => {
  loading.value = true
  try {
    // 模拟API请求
    await new Promise(resolve => setTimeout(resolve, 500))

    const data = generateMockData()
    contentList.value = data.slice(
      (pagination.currentPage - 1) * pagination.pageSize,
      pagination.currentPage * pagination.pageSize
    )
    pagination.total = data.length
  } catch (_error) {
    console.error('加载内容列表失败:', _error)
  } finally {
    loading.value = false
  }
}

// 处理搜索
const handleSearch = () => {
  pagination.currentPage = 1
  loadContentList()
}

// 重置表单
const resetForm = () => {
  Object.keys(searchForm).forEach(key => {
    searchForm[key] = ''
  })
  searchForm.publishTime = []
  pagination.currentPage = 1
  loadContentList()
}

// 处理选择变化
const handleSelectionChange = (val: ContentItem[]) => {
  selectedRows.value = val
}

const handleAddContent = () => {
  router.push('/admin/content/add')
}

const handleEdit = (row: ContentItem) => {
  router.push(`/admin/content/edit/${row.id}`)
}

const handlePublish = (row: ContentItem) => {
  console.log('发布内容:', row)
  row.status = 1
}

const handleUnpublish = (row: ContentItem) => {
  console.log('下架内容:', row)
  row.status = 0
}

const handleDelete = (row: ContentItem) => {
  console.log('删除内容:', row)
  const index = contentList.value.findIndex(item => item.id === row.id)
  if (index !== -1) {
    contentList.value.splice(index, 1)
  }
}

const handleBatchPublish = () => {
  if (selectedRows.value.length === 0) {
    ElMessage.warning('请选择要发布的内容')
    return
  }
  console.log('批量发布:', selectedRows.value)
  selectedRows.value.forEach(row => {
    row.status = 1
  })
}

const handleBatchUnpublish = () => {
  if (selectedRows.value.length === 0) {
    ElMessage.warning('请选择要下架的内容')
    return
  }
  console.log('批量下架:', selectedRows.value)
  selectedRows.value.forEach(row => {
    row.status = 0
  })
}

const handleBatchDelete = () => {
  if (selectedRows.value.length === 0) {
    ElMessage.warning('请选择要删除的内容')
    return
  }
  console.log('批量删除:', selectedRows.value)
  selectedRows.value.forEach(row => {
    const index = contentList.value.findIndex(item => item.id === row.id)
    if (index !== -1) {
      contentList.value.splice(index, 1)
    }
  })
  selectedRows.value = []
}

const handleSizeChange = (size: number) => {
  pagination.pageSize = size
  loadContentList()
}

const handleCurrentChange = (current: number) => {
  pagination.currentPage = current
  loadContentList()
}

// 初始化
onMounted(() => {
  loadContentList()
})
</script>

<style scoped lang="scss">
// 导入变量
@use '@/styles/variables.scss' as *;

.content-view {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #e4e7eb 100%);
  padding: $spacing-xl;

  .page-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: $spacing-xl;
    padding: $spacing-lg;
    background: linear-gradient(135deg, $primary-color 0%, $primary-dark 100%);
    border-radius: $border-radius-lg;
    box-shadow: 0 15px 35px rgba(39, 169, 226, 0.3);

    .page-title {
      font-size: 28px;
      font-weight: 700;
      color: #fff;
      margin: 0;
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }

    .page-actions {
      display: flex;
      gap: $spacing-md;
      flex-wrap: wrap;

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

        &--success {
          background: rgba(103, 194, 58, 0.2);
          border: 1px solid rgba(103, 194, 58, 0.3);
          color: #fff;

          &:hover {
            background: rgba(103, 194, 58, 0.3);
            box-shadow: 0 4px 12px rgba(103, 194, 58, 0.4);
          }
        }

        &--warning {
          background: rgba(230, 162, 60, 0.2);
          border: 1px solid rgba(230, 162, 60, 0.3);
          color: #fff;

          &:hover {
            background: rgba(230, 162, 60, 0.3);
            box-shadow: 0 4px 12px rgba(230, 162, 60, 0.4);
          }
        }

        &--danger {
          background: rgba(245, 108, 108, 0.2);
          border: 1px solid rgba(245, 108, 108, 0.3);
          color: #fff;

          &:hover {
            background: rgba(245, 108, 108, 0.3);
            box-shadow: 0 4px 12px rgba(245, 108, 108, 0.4);
          }
        }
      }
    }
  }

  .filter-card {
    margin-bottom: $spacing-xl;
    border-radius: $border-radius-lg;
    overflow: hidden;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
    background: $bg-color;
    transition: all 0.3s ease;

    &:hover {
      box-shadow: 0 15px 35px rgba(0, 0, 0, 0.15);
    }

    .el-card__body {
      padding: $spacing-lg;
    }
  }

  .filter-form {
    display: flex;
    align-items: center;
    gap: $spacing-lg;
    flex-wrap: wrap;

    .el-form-item {
      margin-bottom: 0;

      .el-input,
      .el-select,
      .el-date-picker {
        width: 200px;
        border-radius: $border-radius-base;
        transition: all 0.3s ease;

        &:hover {
          box-shadow: 0 0 0 2px rgba(39, 169, 226, 0.2);
        }

        &.is-focus {
          box-shadow: 0 0 0 3px rgba(39, 169, 226, 0.3);
        }
      }

      .el-date-picker {
        width: 280px;
      }
    }

    .el-button {
      border-radius: $border-radius-base;
      transition: all 0.3s ease;

      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(39, 169, 226, 0.3);
      }

      &--primary {
        background: linear-gradient(135deg, $primary-color 0%, $primary-dark 100%);
        border: none;
        box-shadow: 0 3px 8px rgba(39, 169, 226, 0.3);

        &:hover {
          box-shadow: 0 6px 16px rgba(39, 169, 226, 0.4);
        }
      }
    }
  }

  /* 下拉菜单样式优化 */
  :deep(.el-select-dropdown) {
    border-radius: $border-radius-base;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
    border: 1px solid rgba(39, 169, 226, 0.2);
    overflow: hidden;
    transition: all 0.3s ease;

    .el-select-dropdown__item {
      padding: 12px 16px;
      transition: all 0.3s ease;
      font-size: 14px;

      &:hover {
        background-color: rgba(39, 169, 226, 0.1);
        color: $primary-color;
        transform: translateX(5px);
      }

      &:focus {
        background-color: rgba(39, 169, 226, 0.1);
      }

      &.selected {
        background-color: rgba(39, 169, 226, 0.15);
        color: $primary-color;
        font-weight: $font-weight-medium;
      }
    }

    .el-select-dropdown__empty {
      padding: 20px 0;
      color: #999;
    }
  }

  .content-card {
    border-radius: $border-radius-lg;
    overflow: hidden;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
    background: $bg-color;
    transition: all 0.3s ease;

    &:hover {
      box-shadow: 0 15px 35px rgba(0, 0, 0, 0.15);
    }

    .el-card__body {
      padding: $spacing-lg;
    }

    .el-table {
      border-radius: $border-radius-base;
      overflow: hidden;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);

      th {
        background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
        font-weight: 600;
        color: #495057;
        padding: 16px;
        border-bottom: 1px solid $border-light;
      }

      td {
        padding: 14px 16px;
        transition: all 0.3s ease;

        &:hover {
          background-color: rgba(39, 169, 226, 0.05);
        }
      }

      .el-table__row {
        transition: all 0.3s ease;
        border-bottom: 1px solid $border-light;

        &:last-child {
          border-bottom: none;
        }

        &:hover {
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }
      }

      .content-title {
        font-weight: 500;
        color: #2c3e50;
        transition: all 0.3s ease;

        &:hover {
          color: $primary-color;
          text-decoration: underline;
        }
      }

      .content-status {
        border-radius: 12px;
        font-size: 12px;
        padding: 4px 12px;
        font-weight: 500;
        transition: all 0.3s ease;

        &:hover {
          transform: scale(1.05);
        }
      }

      /* 操作按钮优化 */
      .action-buttons {
        display: flex;
        align-items: center;
        gap: 8px;
        flex-wrap: wrap;

        .action-btn {
          border-radius: $border-radius-base;
          transition: all 0.3s ease;

          &:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
          }
        }
      }
    }

    .pagination-container {
      display: flex;
      justify-content: flex-end;
      margin-top: $spacing-xl;

      .el-pagination {
        .el-pager li {
          border-radius: $border-radius-base;
          transition: all 0.3s ease;

          &:hover {
            transform: translateY(-1px);
          }

          &.is-active {
            background: linear-gradient(135deg, $primary-color 0%, $primary-dark 100%);
            border-color: $primary-color;
            color: #fff;
          }

          &:hover:not(.is-active) {
            color: $primary-color;
          }
        }
      }
    }
  }

  .el-tag {
    border-radius: $border-radius-base;
    padding: 4px 12px;
    font-size: 12px;
    font-weight: 500;
    transition: all 0.3s ease;

    &:hover {
      transform: scale(1.05);
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }
  }

  .el-button {
    border-radius: $border-radius-base;
    transition: all 0.3s ease;

    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }

    &:active {
      transform: translateY(0);
    }
  }
}

/* 响应式设计 */
@media (max-width: $breakpoint-lg) {
  .content-view {
    padding: $spacing-lg;
  }

  .page-header {
    flex-direction: column;
    align-items: flex-start;
    gap: $spacing-md;

    .page-actions {
      width: 100%;
      justify-content: flex-start;
    }
  }

  .filter-form {
    .el-form-item {
      .el-input,
      .el-select {
        width: 160px;
      }

      .el-date-picker {
        width: 240px;
      }
    }
  }
}

@media (max-width: $breakpoint-md) {
  .content-view {
    padding: $spacing-md;
  }

  .filter-form {
    flex-direction: column;
    align-items: stretch;
    gap: $spacing-md;

    .el-form-item {
      .el-input,
      .el-select,
      .el-date-picker {
        width: 100%;
      }
    }
  }

  .action-buttons {
    justify-content: center;
  }

  .pagination-container {
    justify-content: center;
  }
}
</style>
