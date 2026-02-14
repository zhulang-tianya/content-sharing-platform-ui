<template>
  <div class="category-view">
    <!-- 页面标题 -->
    <div class="page-header">
      <h2 class="page-title">分类管理</h2>
      <div class="page-actions">
        <el-button type="primary" @click="handleAddCategory">
          <el-icon><Plus /></el-icon>
          添加分类
        </el-button>
        <el-button type="success" @click="handleBatchEnable">
          <el-icon><Check /></el-icon>
          批量启用
        </el-button>
        <el-button type="warning" @click="handleBatchDisable">
          <el-icon><Close /></el-icon>
          批量禁用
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
        <el-form-item label="分类名称">
          <el-input v-model="searchForm.name" placeholder="请输入分类名称" clearable />
        </el-form-item>
        <el-form-item label="状态">
          <el-select
            v-model="searchForm.status"
            placeholder="请选择状态"
            clearable
            popper-append-to-body
          >
            <el-option label="启用" value="1" />
            <el-option label="禁用" value="0" />
          </el-select>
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

    <!-- 分类列表 -->
    <el-card class="category-card" shadow="hover">
      <el-table
        v-loading="loading"
        :data="categoryList"
        style="width: 100%"
        @selection-change="handleSelectionChange"
      >
        <el-table-column type="selection" width="55" />
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="name" label="分类名称" min-width="150">
          <template #default="scope">
            <span class="category-name">{{ scope.row.name }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="parentName" label="父分类" width="150" />
        <el-table-column prop="sort" label="排序" width="100" />
        <el-table-column prop="contentCount" label="内容数" width="100">
          <template #default="scope">
            <el-tag type="info" size="small">
              {{ scope.row.contentCount }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="100">
          <template #default="scope">
            <el-tag
              :type="scope.row.status === 1 ? 'success' : 'warning'"
              size="small"
              class="category-status"
            >
              {{ scope.row.status === 1 ? '启用' : '禁用' }}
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
                @click="handleEnable(scope.row)"
              >
                <el-icon><Check /></el-icon>
                启用
              </el-button>
              <el-button
                v-else
                type="warning"
                size="small"
                class="action-btn"
                @click="handleDisable(scope.row)"
              >
                <el-icon><Close /></el-icon>
                禁用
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

    <!-- 添加/编辑分类对话框 -->
    <el-dialog v-model="dialogVisible" :title="dialogTitle" width="500px" class="category-dialog">
      <el-form
        ref="categoryFormRef"
        :model="categoryForm"
        :rules="categoryRules"
        label-width="100px"
      >
        <el-form-item label="分类名称" prop="name">
          <el-input v-model="categoryForm.name" placeholder="请输入分类名称" />
        </el-form-item>
        <el-form-item label="父分类" prop="parentId">
          <el-select
            v-model="categoryForm.parentId"
            placeholder="请选择父分类"
            popper-append-to-body
          >
            <el-option label="无" value="0" />
            <el-option
              v-for="category in parentCategories"
              :key="category.id"
              :label="category.name"
              :value="category.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="排序" prop="sort">
          <el-input-number v-model="categoryForm.sort" :min="0" :max="999" />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-radio-group v-model="categoryForm.status">
            <el-radio label="1">启用</el-radio>
            <el-radio label="0">禁用</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="描述">
          <el-input
            v-model="categoryForm.description"
            type="textarea"
            :rows="3"
            placeholder="请输入分类描述"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="handleDialogSubmit">确定</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { Plus, Check, Close, Delete, Search, RefreshRight } from '@element-plus/icons-vue'

// 响应式状态
const loading = ref(false)
const dialogVisible = ref(false)
const dialogTitle = ref('添加分类')
const categoryFormRef = ref(null)
const selectedRows = ref([])

// 搜索表单
const searchForm = reactive({
  name: '',
  status: ''
})

// 分类表单
const categoryForm = reactive({
  id: '',
  name: '',
  parentId: '0',
  sort: 0,
  status: 1,
  description: ''
})

// 表单验证规则
const categoryRules = {
  name: [
    { required: true, message: '请输入分类名称', trigger: 'blur' },
    { min: 1, max: 50, message: '分类名称长度应在1-50个字符之间', trigger: 'blur' }
  ],
  sort: [{ required: true, message: '请输入排序值', trigger: 'blur' }],
  status: [{ required: true, message: '请选择状态', trigger: 'change' }]
}

// 分页
const pagination = reactive({
  currentPage: 1,
  pageSize: 10,
  total: 0
})

// 分类列表
const categoryList = ref([])
const parentCategories = ref([])

// 生成模拟数据
const generateMockData = () => {
  const data = []
  const categories = [
    { id: 1, name: '技术文档', parentId: 0, sort: 1, status: 1, contentCount: 120 },
    { id: 2, name: '博客文章', parentId: 0, sort: 2, status: 1, contentCount: 85 },
    { id: 3, name: '新闻资讯', parentId: 0, sort: 3, status: 1, contentCount: 60 },
    { id: 4, name: '教程指南', parentId: 0, sort: 4, status: 1, contentCount: 45 },
    { id: 5, name: '前端开发', parentId: 1, sort: 1, status: 1, contentCount: 55 },
    { id: 6, name: '后端开发', parentId: 1, sort: 2, status: 1, contentCount: 45 },
    { id: 7, name: '移动开发', parentId: 1, sort: 3, status: 1, contentCount: 20 },
    { id: 8, name: 'Vue', parentId: 5, sort: 1, status: 1, contentCount: 30 },
    { id: 9, name: 'React', parentId: 5, sort: 2, status: 1, contentCount: 25 },
    { id: 10, name: 'Java', parentId: 6, sort: 1, status: 1, contentCount: 20 }
  ]

  categories.forEach(category => {
    data.push({
      ...category,
      parentName:
        category.parentId === 0
          ? '无'
          : categories.find(c => c.id === category.parentId)?.name || '无',
      createTime: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000)
        .toISOString()
        .slice(0, 19)
        .replace('T', ' '),
      updateTime: new Date(Date.now() - Math.random() * 15 * 24 * 60 * 60 * 1000)
        .toISOString()
        .slice(0, 19)
        .replace('T', ' ')
    })
  })

  return data
}

// 加载分类列表
const loadCategoryList = async () => {
  loading.value = true
  try {
    // 模拟API请求
    await new Promise(resolve => setTimeout(resolve, 500))

    const data = generateMockData()
    categoryList.value = data.slice(
      (pagination.currentPage - 1) * pagination.pageSize,
      pagination.currentPage * pagination.pageSize
    )
    pagination.total = data.length

    // 生成父分类列表（只包含一级分类）
    parentCategories.value = data.filter(category => category.parentId === 0)
  } catch (_error) {
    console.error('加载分类列表失败:', _error)
  } finally {
    loading.value = false
  }
}

// 处理搜索
const handleSearch = () => {
  pagination.currentPage = 1
  loadCategoryList()
}

// 重置表单
const resetForm = () => {
  Object.keys(searchForm).forEach(key => {
    searchForm[key] = ''
  })
  pagination.currentPage = 1
  loadCategoryList()
}

// 处理选择变化
const handleSelectionChange = val => {
  selectedRows.value = val
}

// 处理添加分类
const handleAddCategory = () => {
  dialogTitle.value = '添加分类'
  Object.assign(categoryForm, {
    id: '',
    name: '',
    parentId: '0',
    sort: 0,
    status: 1,
    description: ''
  })
  dialogVisible.value = true
}

// 处理编辑分类
const handleEdit = row => {
  dialogTitle.value = '编辑分类'
  Object.assign(categoryForm, row)
  dialogVisible.value = true
}

// 处理对话框提交
const handleDialogSubmit = async () => {
  if (!categoryFormRef.value) return

  try {
    await categoryFormRef.value.validate()
    console.log('提交表单:', categoryForm)
    // 这里应该调用API保存分类
    ElMessage.success('保存成功')
    dialogVisible.value = false
    loadCategoryList()
  } catch (_error) {
    console.error('表单验证失败:', _error)
  }
}

// 处理启用
const handleEnable = row => {
  console.log('启用分类:', row)
  // 这里应该调用API启用分类
  row.status = 1
}

// 处理禁用
const handleDisable = row => {
  console.log('禁用分类:', row)
  // 这里应该调用API禁用分类
  row.status = 0
}

// 处理删除
const handleDelete = row => {
  console.log('删除分类:', row)
  // 这里应该调用API删除分类
  const index = categoryList.value.findIndex(item => item.id === row.id)
  if (index !== -1) {
    categoryList.value.splice(index, 1)
  }
}

// 处理批量启用
const handleBatchEnable = () => {
  if (selectedRows.value.length === 0) {
    ElMessage.warning('请选择要启用的分类')
    return
  }
  console.log('批量启用:', selectedRows.value)
  // 这里应该调用API批量启用分类
  selectedRows.value.forEach(row => {
    row.status = 1
  })
}

// 处理批量禁用
const handleBatchDisable = () => {
  if (selectedRows.value.length === 0) {
    ElMessage.warning('请选择要禁用的分类')
    return
  }
  console.log('批量禁用:', selectedRows.value)
  // 这里应该调用API批量禁用分类
  selectedRows.value.forEach(row => {
    row.status = 0
  })
}

// 处理批量删除
const handleBatchDelete = () => {
  if (selectedRows.value.length === 0) {
    ElMessage.warning('请选择要删除的分类')
    return
  }
  console.log('批量删除:', selectedRows.value)
  // 这里应该调用API批量删除分类
  selectedRows.value.forEach(row => {
    const index = categoryList.value.findIndex(item => item.id === row.id)
    if (index !== -1) {
      categoryList.value.splice(index, 1)
    }
  })
  selectedRows.value = []
}

// 处理分页大小变化
const handleSizeChange = size => {
  pagination.pageSize = size
  loadCategoryList()
}

// 处理分页当前页变化
const handleCurrentChange = current => {
  pagination.currentPage = current
  loadCategoryList()
}

// 初始化
onMounted(() => {
  loadCategoryList()
})
</script>

<style scoped lang="scss">
// 导入变量
@use '@/styles/variables.scss' as *;

.category-view {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #e4e7eb 100%);
  padding: $spacing-xl;

  .page-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: $spacing-xl;
    padding-bottom: $spacing-md;
    border-bottom: 2px solid rgba(39, 169, 226, 0.2);

    .page-title {
      font-size: 28px;
      font-weight: 700;
      color: #2c3e50;
      margin: 0;
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }

    .page-actions {
      display: flex;
      gap: $spacing-md;

      .el-button {
        border-radius: $border-radius-base;
        transition: all 0.3s ease;

        &:hover {
          transform: translateY(-1px);
        }

        &--primary {
          background: linear-gradient(135deg, #27a9e2 0%, #1976d2 100%);
          border: none;
          box-shadow: 0 3px 8px rgba(39, 169, 226, 0.3);

          &:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 16px rgba(39, 169, 226, 0.4);
          }

          &:active {
            transform: translateY(0);
          }
        }

        &--success {
          background: linear-gradient(135deg, #28a745 0%, #1e7e34 100%);
          border: none;
          box-shadow: 0 3px 8px rgba(40, 167, 69, 0.3);
        }

        &--warning {
          background: linear-gradient(135deg, #ffc107 0%, #d39e00 100%);
          border: none;
          box-shadow: 0 3px 8px rgba(255, 193, 7, 0.3);
        }

        &--danger {
          background: linear-gradient(135deg, #dc3545 0%, #c82333 100%);
          border: none;
          box-shadow: 0 3px 8px rgba(220, 53, 69, 0.3);
        }
      }
    }
  }

  .filter-card {
    margin-bottom: $spacing-xl;
    border-radius: $border-radius-lg;
    overflow: hidden;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(10px);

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
      .el-select {
        width: 180px;
        border-radius: $border-radius-base;
        transition: all 0.3s ease;

        &:hover {
          box-shadow: 0 0 0 2px rgba(39, 169, 226, 0.2);
        }

        &.is-focus {
          box-shadow: 0 0 0 3px rgba(39, 169, 226, 0.3);
        }
      }
    }

    .el-button {
      border-radius: $border-radius-base;
      transition: all 0.3s ease;

      &:hover {
        transform: translateY(-1px);
      }

      &--primary {
        background: linear-gradient(135deg, #27a9e2 0%, #1976d2 100%);
        border: none;
        box-shadow: 0 3px 8px rgba(39, 169, 226, 0.3);
      }
    }
  }

  /* 下拉菜单样式优化 */
  :deep(.el-select-dropdown) {
    border-radius: $border-radius-base;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
    border: 1px solid rgba(39, 169, 226, 0.2);
    overflow: hidden;

    .el-select-dropdown__item {
      padding: 10px 16px;
      transition: all 0.3s ease;
      font-size: 14px;

      &:hover {
        background-color: rgba(39, 169, 226, 0.1);
        color: $primary-color;
      }

      &:focus {
        background-color: rgba(39, 169, 226, 0.1);
      }

      &.selected {
        background-color: rgba(39, 169, 226, 0.15);
        color: $primary-color;
      }
    }

    .el-select-dropdown__empty {
      padding: 20px 0;
      color: #999;
    }
  }

  .category-card {
    border-radius: $border-radius-lg;
    overflow: hidden;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(10px);

    .el-card__body {
      padding: $spacing-lg;
    }

    .el-table {
      border-radius: $border-radius-base;
      overflow: hidden;

      th {
        background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
        font-weight: 600;
        color: #495057;
        padding: 16px;
      }

      td {
        padding: 14px 16px;
        transition: background-color 0.2s ease;

        &:hover {
          background-color: rgba(39, 169, 226, 0.05);
        }
      }

      .el-table__row {
        transition: all 0.3s ease;

        &:hover {
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }
      }

      .category-name {
        font-weight: 500;
        color: #2c3e50;
      }

      .category-status {
        border-radius: 12px;
        font-size: 12px;
        padding: 2px 12px;
        font-weight: 500;
      }

      /* 操作按钮优化 */
      .action-buttons {
        display: flex;
        align-items: center;
        gap: 8px;
        flex-wrap: wrap;

        .action-btn {
          border-radius: 6px;
          transition: all 0.2s ease;

          &:hover {
            transform: translateY(-1px);
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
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
          border-radius: 4px;
          transition: all 0.3s ease;

          &.is-active {
            background: linear-gradient(135deg, #27a9e2 0%, #1976d2 100%);
            border-color: #27a9e2;
          }

          &:hover:not(.is-active) {
            color: #27a9e2;
          }
        }
      }
    }
  }

  .el-tag {
    border-radius: 12px;
    padding: 4px 12px;
    font-size: 12px;
    font-weight: 500;
  }

  .el-button {
    border-radius: $border-radius-base;
    transition: all 0.3s ease;

    &:hover {
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }

    &:active {
      transform: translateY(0);
    }
  }

  .dialog-footer {
    display: flex;
    justify-content: flex-end;
    gap: $spacing-md;
    padding-top: $spacing-lg;
    border-top: 1px solid #e9ecef;

    .el-button {
      border-radius: $border-radius-base;
      padding: 8px 24px;
      transition: all 0.3s ease;

      &:hover {
        transform: translateY(-1px);
      }

      &--primary {
        background: linear-gradient(135deg, #27a9e2 0%, #1976d2 100%);
        border: none;
        box-shadow: 0 3px 8px rgba(39, 169, 226, 0.3);

        &:hover {
          box-shadow: 0 5px 12px rgba(39, 169, 226, 0.4);
        }
      }
    }
  }

  .el-dialog {
    border-radius: $border-radius-base;
    overflow: hidden;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);

    .el-dialog__header {
      background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
      padding: $spacing-lg;
      border-bottom: 1px solid #e9ecef;

      .el-dialog__title {
        font-size: 18px;
        font-weight: 600;
        color: #2c3e50;
      }
    }

    .el-dialog__body {
      padding: $spacing-xl;
    }
  }
}
</style>
