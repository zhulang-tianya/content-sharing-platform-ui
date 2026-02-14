<template>
  <div class="dict-view">
    <!-- 页面标题 -->
    <div class="page-header">
      <h2 class="page-title">字典管理</h2>
      <div class="header-actions">
        <el-button type="success" @click="handleExportDict">
          <el-icon><Download /></el-icon>
          导出
        </el-button>
        <el-button type="info" @click="handleImportDict">
          <el-icon><Upload /></el-icon>
          导入
        </el-button>
        <el-button type="primary" @click="handleAddDict">
          <el-icon><Plus /></el-icon>
          新增字典
        </el-button>
      </div>
    </div>

    <!-- 筛选条件 -->
    <el-card class="filter-card" shadow="hover">
      <el-form :inline="true" :model="filterForm" class="filter-form">
        <el-form-item label="字典名称">
          <el-input v-model="filterForm.name" placeholder="请输入字典名称" clearable />
        </el-form-item>
        <el-form-item label="字典类型">
          <el-input v-model="filterForm.type" placeholder="请输入字典类型" clearable />
        </el-form-item>
        <el-form-item label="状态">
          <el-select
            v-model="filterForm.status"
            placeholder="请选择状态"
            clearable
            popper-append-to-body
          >
            <el-option label="启用" value="enabled" />
            <el-option label="禁用" value="disabled" />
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

    <!-- 字典列表 -->
    <el-card class="dict-card" shadow="hover">
      <el-table :data="dictList" style="width: 100%">
        <el-table-column type="selection" width="55" />
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="name" label="字典名称" min-width="120">
          <template #default="scope">
            <div class="dict-info">
              <span class="dict-name">{{ scope.row.name }}</span>
              <el-tag
                :type="scope.row.status === 'enabled' ? 'success' : 'warning'"
                size="small"
                class="dict-status"
              >
                {{ scope.row.status === 'enabled' ? '启用' : '禁用' }}
              </el-tag>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="type" label="字典类型" width="150" />
        <el-table-column prop="description" label="字典描述" min-width="200" />
        <el-table-column prop="itemCount" label="字典项数量" width="120">
          <template #default="scope">
            <el-tag type="info" size="small">
              {{ scope.row.itemCount || 0 }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="180" />
        <el-table-column prop="updateTime" label="更新时间" width="180" />
        <el-table-column label="操作" min-width="180" fixed="right">
          <template #default="scope">
            <div class="action-buttons">
              <el-button
                type="primary"
                size="small"
                class="action-btn"
                @click="handleViewDict(scope.row)"
              >
                <el-icon><View /></el-icon>
                查看
              </el-button>
              <el-dropdown class="action-dropdown">
                <el-button size="small" class="action-btn">
                  更多
                  <el-icon class="el-icon--right"><ArrowDown /></el-icon>
                </el-button>
                <template #dropdown>
                  <el-dropdown-menu>
                    <el-dropdown-item @click="handleEditDict(scope.row)">
                      <el-icon><Edit /></el-icon>
                      编辑
                    </el-dropdown-item>
                    <el-dropdown-item @click="handleViewDictItems(scope.row)">
                      <el-icon><List /></el-icon>
                      字典项管理
                    </el-dropdown-item>
                    <el-dropdown-item divided @click="handleToggleStatus(scope.row)">
                      <el-icon>
                        <component :is="scope.row.status === 'enabled' ? SwitchButton : Check" />
                      </el-icon>
                      {{ scope.row.status === 'enabled' ? '禁用字典' : '启用字典' }}
                    </el-dropdown-item>
                    <el-dropdown-item
                      divided
                      style="color: #ef4444"
                      @click="handleDeleteDict(scope.row.id)"
                    >
                      <el-icon><Delete /></el-icon>
                      删除字典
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

    <!-- 字典表单对话框 -->
    <el-dialog
      v-model="dictDialogVisible"
      :title="isEditDict ? '编辑字典' : '新增字典'"
      width="500px"
      destroy-on-close
    >
      <el-form ref="dictFormRef" :model="dictForm" :rules="dictFormRules" label-width="100px">
        <el-form-item label="字典名称" prop="name">
          <el-input v-model="dictForm.name" placeholder="请输入字典名称" />
        </el-form-item>
        <el-form-item label="字典类型" prop="type">
          <el-input v-model="dictForm.type" placeholder="请输入字典类型" :disabled="isEditDict" />
        </el-form-item>
        <el-form-item label="字典描述" prop="description">
          <el-input
            v-model="dictForm.description"
            type="textarea"
            :rows="3"
            placeholder="请输入字典描述"
          />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-radio-group v-model="dictForm.status">
            <el-radio value="enabled">启用</el-radio>
            <el-radio value="disabled">禁用</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="dictDialogVisible = false">取消</el-button>
          <el-button type="primary" :loading="savingDict" @click="handleSaveDict">确定</el-button>
        </span>
      </template>
    </el-dialog>

    <!-- 字典项表单对话框 -->
    <el-dialog
      v-model="dictItemDialogVisible"
      :title="isEditDictItem ? '编辑字典项' : '新增字典项'"
      width="500px"
      destroy-on-close
    >
      <el-form
        ref="dictItemFormRef"
        :model="dictItemForm"
        :rules="dictItemFormRules"
        label-width="100px"
      >
        <el-form-item label="字典项标签" prop="label">
          <el-input v-model="dictItemForm.label" placeholder="请输入字典项标签" />
        </el-form-item>
        <el-form-item label="字典项值" prop="value">
          <el-input v-model="dictItemForm.value" placeholder="请输入字典项值" />
        </el-form-item>
        <el-form-item label="排序" prop="sort">
          <el-input-number v-model="dictItemForm.sort" :min="0" :max="999" />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-radio-group v-model="dictItemForm.status">
            <el-radio value="enabled">启用</el-radio>
            <el-radio value="disabled">禁用</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="描述" prop="description">
          <el-input
            v-model="dictItemForm.description"
            type="textarea"
            :rows="2"
            placeholder="请输入描述"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="dictItemDialogVisible = false">取消</el-button>
          <el-button type="primary" :loading="savingDictItem" @click="handleSaveDictItem">
            确定
          </el-button>
        </span>
      </template>
    </el-dialog>

    <!-- 字典项管理对话框 -->
    <el-dialog
      v-model="dictItemsDialogVisible"
      :title="`${currentDict.name || '字典'}项管理`"
      width="800px"
    >
      <div class="dict-items-container">
        <!-- 字典项列表 -->
        <el-card class="dict-items-card" shadow="hover">
          <template #header>
            <div class="card-header">
              <span>字典项列表</span>
              <el-button type="primary" size="small" @click="handleAddDictItem">
                <el-icon><Plus /></el-icon>
                新增字典项
              </el-button>
            </div>
          </template>
          <el-table :data="dictItems" style="width: 100%">
            <el-table-column type="selection" width="55" />
            <el-table-column prop="id" label="ID" width="80" />
            <el-table-column prop="label" label="字典标签" min-width="120" />
            <el-table-column prop="value" label="字典值" width="150" />
            <el-table-column prop="sort" label="排序" width="80">
              <template #default="scope">
                <el-input-number
                  v-model="scope.row.sort"
                  :min="0"
                  :max="999"
                  :step="1"
                  size="small"
                  @change="handleDictItemSortChange(scope.row)"
                />
              </template>
            </el-table-column>
            <el-table-column prop="status" label="状态" width="100">
              <template #default="scope">
                <el-switch
                  v-model="scope.row.status"
                  active-value="enabled"
                  inactive-value="disabled"
                  @change="handleDictItemStatusChange(scope.row)"
                />
              </template>
            </el-table-column>
            <el-table-column prop="description" label="描述" min-width="200" />
            <el-table-column label="操作" width="150" fixed="right">
              <template #default="scope">
                <el-button type="primary" size="small" @click="handleEditDictItem(scope.row)">
                  <el-icon><Edit /></el-icon>
                  编辑
                </el-button>
                <el-button type="danger" size="small" @click="handleDeleteDictItem(scope.row.id)">
                  <el-icon><Delete /></el-icon>
                  删除
                </el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </div>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="dictItemsDialogVisible = false">关闭</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import {
  Plus,
  Search,
  RefreshRight,
  Download,
  Upload,
  Edit,
  Delete,
  View,
  List,
  SwitchButton,
  Check,
  ArrowDown
} from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'

// 响应式数据
const filterForm = reactive({
  name: '',
  type: '',
  status: ''
})

const pagination = reactive({
  currentPage: 1,
  pageSize: 10,
  total: 100
})

// 字典接口定义
interface DictItem {
  id: string
  name: string
  type: string
  description: string
  itemCount: number
  status: string
  createTime: string
  updateTime: string
}

const dictList = ref<DictItem[]>([])
const dictItemsDialogVisible = ref(false)
const currentDict = ref<DictItem>({
  id: '',
  name: '',
  type: '',
  description: '',
  itemCount: 0,
  status: 'enabled',
  createTime: '',
  updateTime: ''
})
const dictItems = ref([])

// 字典表单相关
const dictDialogVisible = ref(false)
const isEditDict = ref(false)
const savingDict = ref(false)
const dictFormRef = ref(null)
const dictForm = reactive({
  id: '',
  name: '',
  type: '',
  description: '',
  status: 'enabled'
})
const dictFormRules = {
  name: [{ required: true, message: '请输入字典名称', trigger: 'blur' }],
  type: [{ required: true, message: '请输入字典类型', trigger: 'blur' }]
}

// 字典项表单相关
const dictItemDialogVisible = ref(false)
const isEditDictItem = ref(false)
const savingDictItem = ref(false)
const dictItemFormRef = ref(null)
const dictItemForm = reactive({
  id: '',
  label: '',
  value: '',
  sort: 0,
  status: 'enabled',
  description: ''
})
const dictItemFormRules = {
  label: [{ required: true, message: '请输入字典项标签', trigger: 'blur' }],
  value: [{ required: true, message: '请输入字典项值', trigger: 'blur' }]
}

// 加载字典列表
const loadDictList = async () => {
  try {
    // 实际项目中这里会调用API获取字典数据
    // const response = await request.get('/dict/list', {
    //   params: {
    //     page: pagination.currentPage,
    //     pageSize: pagination.pageSize,
    //     ...filterForm
    //   }
    // })
    // dictList.value = response.data.list
    // pagination.total = response.data.total

    // 模拟数据
    dictList.value = [
      {
        id: '1',
        name: '用户状态',
        type: 'user_status',
        description: '用户状态字典',
        itemCount: 2,
        status: 'enabled',
        createTime: '2026-01-01 00:00:00',
        updateTime: '2026-01-01 00:00:00'
      },
      {
        id: '2',
        name: '角色类型',
        type: 'role_type',
        description: '角色类型字典',
        itemCount: 3,
        status: 'enabled',
        createTime: '2026-01-01 00:00:00',
        updateTime: '2026-01-01 00:00:00'
      },
      {
        id: '3',
        name: '菜单类型',
        type: 'menu_type',
        description: '菜单类型字典',
        itemCount: 2,
        status: 'enabled',
        createTime: '2026-01-01 00:00:00',
        updateTime: '2026-01-01 00:00:00'
      },
      {
        id: '4',
        name: '操作类型',
        type: 'operation_type',
        description: '操作类型字典',
        itemCount: 4,
        status: 'enabled',
        createTime: '2026-01-01 00:00:00',
        updateTime: '2026-01-01 00:00:00'
      }
    ]
  } catch (_error) {}
}

// 加载字典项
const loadDictItems = async dictId => {
  try {
    // 实际项目中这里会调用API获取字典项数据
    // const response = await request.get(`/dict/items/${dictId}`)
    // dictItems.value = response.data

    // 模拟数据
    if (dictId === '1') {
      // 用户状态
      dictItems.value = [
        {
          id: '1-1',
          dictId: '1',
          label: '启用',
          value: 'enabled',
          sort: 1,
          status: 'enabled',
          description: '用户已启用'
        },
        {
          id: '1-2',
          dictId: '1',
          label: '禁用',
          value: 'disabled',
          sort: 2,
          status: 'enabled',
          description: '用户已禁用'
        }
      ]
    } else if (dictId === '2') {
      // 角色类型
      dictItems.value = [
        {
          id: '2-1',
          dictId: '2',
          label: '超级管理员',
          value: 'admin',
          sort: 1,
          status: 'enabled',
          description: '系统最高权限'
        },
        {
          id: '2-2',
          dictId: '2',
          label: '系统管理员',
          value: 'system_admin',
          sort: 2,
          status: 'enabled',
          description: '系统管理权限'
        },
        {
          id: '2-3',
          dictId: '2',
          label: '普通用户',
          value: 'user',
          sort: 3,
          status: 'enabled',
          description: '普通用户权限'
        }
      ]
    } else if (dictId === '3') {
      // 菜单类型
      dictItems.value = [
        {
          id: '3-1',
          dictId: '3',
          label: '菜单',
          value: 'menu',
          sort: 1,
          status: 'enabled',
          description: '菜单类型'
        },
        {
          id: '3-2',
          dictId: '3',
          label: '按钮',
          value: 'button',
          sort: 2,
          status: 'enabled',
          description: '按钮类型'
        }
      ]
    } else if (dictId === '4') {
      // 操作类型
      dictItems.value = [
        {
          id: '4-1',
          dictId: '4',
          label: '新增',
          value: 'add',
          sort: 1,
          status: 'enabled',
          description: '新增操作'
        },
        {
          id: '4-2',
          dictId: '4',
          label: '编辑',
          value: 'edit',
          sort: 2,
          status: 'enabled',
          description: '编辑操作'
        },
        {
          id: '4-3',
          dictId: '4',
          label: '删除',
          value: 'delete',
          sort: 3,
          status: 'enabled',
          description: '删除操作'
        },
        {
          id: '4-4',
          dictId: '4',
          label: '查询',
          value: 'query',
          sort: 4,
          status: 'enabled',
          description: '查询操作'
        }
      ]
    } else {
      dictItems.value = []
    }
  } catch (_error) {}
}

// 搜索
const handleSearch = () => {
  pagination.currentPage = 1
  loadDictList()
}

// 重置
const handleReset = () => {
  Object.assign(filterForm, {
    name: '',
    type: '',
    status: ''
  })
  handleSearch()
}

// 处理新增字典
const handleAddDict = () => {
  isEditDict.value = false
  Object.assign(dictForm, {
    id: '',
    name: '',
    type: '',
    description: '',
    status: 'enabled'
  })
  dictDialogVisible.value = true
}

// 处理查看字典
const handleViewDict = row => {
  isEditDict.value = true
  Object.assign(dictForm, {
    id: row.id,
    name: row.name,
    type: row.type,
    description: row.description,
    status: row.status
  })
  dictDialogVisible.value = true
}

// 处理编辑字典
const handleEditDict = row => {
  isEditDict.value = true
  Object.assign(dictForm, {
    id: row.id,
    name: row.name,
    type: row.type,
    description: row.description,
    status: row.status
  })
  dictDialogVisible.value = true
}

// 处理保存字典
const handleSaveDict = async () => {
  if (!dictFormRef.value) return
  try {
    await dictFormRef.value.validate()
    savingDict.value = true

    // 实际项目中调用API
    // if (isEditDict.value) {
    //   await dictApi.update(dictForm)
    // } else {
    //   await dictApi.create(dictForm)
    // }

    ElMessage.success(isEditDict.value ? '编辑成功' : '新增成功')
    dictDialogVisible.value = false
    loadDictList()
  } catch (_error) {
    if (_error !== false) {
      ElMessage.error('保存失败')
    }
  } finally {
    savingDict.value = false
  }
}

// 处理查看字典项
const handleViewDictItems = row => {
  currentDict.value = row
  dictItemsDialogVisible.value = true
  loadDictItems(row.id)
}

// 处理新增字典项
const handleAddDictItem = () => {
  isEditDictItem.value = false
  Object.assign(dictItemForm, {
    id: '',
    label: '',
    value: '',
    sort: 0,
    status: 'enabled',
    description: ''
  })
  dictItemDialogVisible.value = true
}

// 处理编辑字典项
const handleEditDictItem = row => {
  isEditDictItem.value = true
  Object.assign(dictItemForm, {
    id: row.id,
    label: row.label,
    value: row.value,
    sort: row.sort,
    status: row.status,
    description: row.description
  })
  dictItemDialogVisible.value = true
}

// 处理保存字典项
const handleSaveDictItem = async () => {
  if (!dictItemFormRef.value) return
  try {
    await dictItemFormRef.value.validate()
    savingDictItem.value = true

    // 实际项目中调用API
    // if (isEditDictItem.value) {
    //   await dictApi.updateItem(dictItemForm)
    // } else {
    //   await dictApi.createItem(currentDict.value.id, dictItemForm)
    // }

    ElMessage.success(isEditDictItem.value ? '编辑成功' : '新增成功')
    dictItemDialogVisible.value = false
    loadDictItems(currentDict.value.id)
  } catch (_error) {
    if (_error !== false) {
      ElMessage.error('保存失败')
    }
  } finally {
    savingDictItem.value = false
  }
}

// 处理字典项排序变化
const handleDictItemSortChange = row => {
  // 实际项目中这里会调用API更新字典项排序
}

// 处理字典项状态变化
const handleDictItemStatusChange = row => {
  // 实际项目中这里会调用API更新字典项状态
}

// 处理删除字典项
const handleDeleteDictItem = async id => {
  try {
    await ElMessageBox.confirm('确定要删除该字典项吗？删除后不可恢复', '删除确认', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    // 实际项目中调用API删除
    // await dictApi.deleteItem(id)
    ElMessage.success('删除成功')
    loadDictItems(currentDict.value.id)
  } catch (_error) {
    if (_error !== 'cancel') {
      ElMessage.error('删除失败')
    }
  }
}

// 处理切换字典状态
const handleToggleStatus = row => {
  // 实际项目中这里会调用API切换字典状态
  loadDictList()
}

// 处理删除字典
const handleDeleteDict = async id => {
  try {
    await ElMessageBox.confirm('确定要删除该字典吗？删除后不可恢复', '删除确认', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    // 实际项目中调用API删除
    // await dictApi.delete(id)
    ElMessage.success('删除成功')
    loadDictList()
  } catch (_error) {
    if (_error !== 'cancel') {
      ElMessage.error('删除失败')
    }
  }
}

// 处理导出字典
const handleExportDict = async () => {
  try {
    // 导出为JSON文件
    const json = JSON.stringify(dictList.value, null, 2)
    const blob = new Blob([json], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `字典数据_${new Date().toISOString().split('T')[0]}.json`
    link.click()
    URL.revokeObjectURL(url)

    ElMessage.success('字典数据导出成功')
  } catch (_error) {
    ElMessage.error('导出字典失败')
  }
}

// 处理导入字典
const handleImportDict = () => {
  // 显示导入对话框
  ElMessage.info('导入功能开发中')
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
  loadDictList()
})
</script>

<style scoped lang="scss">
// 导入变量
@use '@/styles/variables.scss' as *;

.dict-view {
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
      .el-select {
        width: 200px;
      }

      .el-button {
        border-radius: 6px;
      }
    }
  }

  .dict-card {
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

    .dict-info {
      display: flex;
      align-items: center;
      gap: 12px;
      justify-content: space-between;
    }

    .dict-name {
      flex: 1;
      font-weight: 500;
      color: #334155;
    }

    .dict-status {
      border-radius: 12px;
      font-size: 12px;
      padding: 2px 12px;
      font-weight: 500;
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
      flex-wrap: wrap;

      .action-btn {
        border-radius: 6px;
        transition: all 0.2s ease;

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

            &:divided {
              border-top: 1px solid #e2e8f0;
            }
          }
        }
      }
    }
  }

  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .dict-items-container {
    max-height: 600px;
    overflow-y: auto;
  }

  .dict-items-card {
    margin-bottom: $spacing-lg;
  }

  .dialog-footer {
    display: flex;
    justify-content: flex-end;
    gap: $spacing-sm;
  }
}
</style>
