<template>
  <div class="user-view">
    <!-- 页面标题 -->
    <div class="page-header">
      <h2 class="page-title">用户管理</h2>
      <el-button type="primary" @click="handleAddUser">
        <el-icon><Plus /></el-icon>
        新增用户
      </el-button>
    </div>

    <!-- 筛选条件 -->
    <div class="filter-section">
      <el-card class="filter-card" shadow="hover">
        <el-form :inline="true" :model="filterForm" class="filter-form" label-width="100px">
          <el-form-item label="用户名">
            <el-input
              v-model="filterForm.username"
              placeholder="请输入用户名"
              clearable
              class="filter-input"
            />
          </el-form-item>
          <el-form-item label="姓名">
            <el-input
              v-model="filterForm.name"
              placeholder="请输入姓名"
              clearable
              class="filter-input"
            />
          </el-form-item>
          <el-form-item label="邮箱">
            <el-input
              v-model="filterForm.email"
              placeholder="请输入邮箱"
              clearable
              class="filter-input"
            />
          </el-form-item>
          <el-form-item label="角色">
            <el-select
              v-model="filterForm.role"
              placeholder="请选择角色"
              clearable
              class="filter-select"
              popper-append-to-body
            >
              <el-option label="管理员" value="admin" />
              <el-option label="普通用户" value="user" />
              <el-option label="访客" value="guest" />
            </el-select>
          </el-form-item>
          <el-form-item label="状态">
            <el-select
              v-model="filterForm.status"
              placeholder="请选择状态"
              clearable
              class="filter-select"
              popper-append-to-body
            >
              <el-option label="启用" value="enabled" />
              <el-option label="禁用" value="disabled" />
            </el-select>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" :icon="Search" class="search-btn" @click="handleSearch">
              搜索
            </el-button>
            <el-button :icon="RefreshRight" class="reset-btn" @click="handleReset">重置</el-button>
          </el-form-item>
        </el-form>
      </el-card>
    </div>

    <!-- 用户列表 -->
    <div class="user-section">
      <el-card class="user-card" shadow="hover">
        <div class="card-header">
          <span class="card-title">用户列表</span>
          <div class="card-actions">
            <el-button size="small" @click="handleExport">
              <el-icon><Download /></el-icon>
              导出
            </el-button>
          </div>
        </div>

        <el-table
          v-loading="loading"
          :data="userList"
          style="width: 100%"
          class="user-table"
          :row-class-name="tableRowClassName"
          element-loading-text="加载中..."
          element-loading-background="rgba(255, 255, 255, 0.9)"
          height="600"
          border
        >
          <el-table-column type="selection" width="55" />
          <el-table-column prop="id" label="ID" width="80" />
          <el-table-column prop="username" label="用户名" min-width="120">
            <template #default="scope">
              <div class="user-info">
                <div class="user-details">
                  <span class="username">{{ scope.row.username }}</span>
                  <span class="user-id">{{ scope.row.id }}</span>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column prop="nickname" label="姓名" width="120" />
          <el-table-column prop="email" label="邮箱" width="200" />
          <el-table-column prop="phone" label="手机号" width="150" />
          <el-table-column prop="roles" label="角色" width="120">
            <template #default="scope">
              <el-tag :type="getRoleTagType(scope.row.roles?.[0] || 'user')" class="role-tag">
                {{ getRoleName(scope.row.roles?.[0] || 'user') }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="status" label="状态" width="100">
            <template #default="scope">
              <el-tag :type="scope.row.status === 1 ? 'success' : 'warning'" class="status-tag">
                {{ scope.row.status === 1 ? '启用' : '禁用' }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="createTime" label="创建时间" width="180" />
          <el-table-column prop="lastLoginTime" label="最后登录时间" width="180">
            <template #default="scope">
              <span :class="{ 'last-login-recent': isRecentLogin(scope.row.lastLoginTime) }">
                {{ scope.row.lastLoginTime }}
              </span>
            </template>
          </el-table-column>
          <el-table-column label="操作" min-width="180" fixed="right">
            <template #default="scope">
              <div class="action-buttons">
                <el-button type="default" size="small" @click="handleViewUser(scope.row)">
                  <el-icon><View /></el-icon>
                  查看
                </el-button>
                <el-dropdown class="action-dropdown">
                  <el-button size="small">
                    更多
                    <el-icon class="el-icon--right"><ArrowDown /></el-icon>
                  </el-button>
                  <template #dropdown>
                    <el-dropdown-menu>
                      <el-dropdown-item @click="handleEditUser(scope.row)">
                        <el-icon><Edit /></el-icon>
                        编辑
                      </el-dropdown-item>
                      <el-dropdown-item @click="handleToggleStatus(scope.row)">
                        <el-icon v-if="scope.row.status === 1">
                          <SwitchButton />
                        </el-icon>
                        <el-icon v-else>
                          <Check />
                        </el-icon>
                        {{ scope.row.status === 1 ? '禁用' : '启用' }}
                      </el-dropdown-item>
                      <el-dropdown-item
                        divided
                        style="color: #ef4444"
                        @click="handleDeleteUser(scope.row.userId)"
                      >
                        <el-icon><Delete /></el-icon>
                        删除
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
            class="pagination"
            @size-change="handleSizeChange"
            @current-change="handleCurrentChange"
          />
        </div>
      </el-card>
    </div>

    <!-- 新增/编辑用户对话框 -->
    <el-dialog
      v-model="userDialogVisible"
      :title="isEditMode ? '编辑用户' : '新增用户'"
      width="600px"
      destroy-on-close
    >
      <el-form ref="userFormRef" :model="userForm" :rules="userRules" label-width="100px">
        <el-form-item label="用户名" prop="username">
          <el-input v-model="userForm.username" placeholder="请输入用户名" :disabled="isEditMode" />
        </el-form-item>
        <el-form-item label="姓名" prop="nickname">
          <el-input v-model="userForm.nickname" placeholder="请输入姓名" />
        </el-form-item>
        <el-form-item label="邮箱" prop="email">
          <el-input v-model="userForm.email" placeholder="请输入邮箱" type="email" />
        </el-form-item>
        <el-form-item label="手机号" prop="phone">
          <el-input v-model="userForm.phone" placeholder="请输入手机号" />
        </el-form-item>
        <el-form-item label="角色" prop="roles">
          <el-select v-model="userForm.roles" placeholder="请选择角色" popper-append-to-body>
            <el-option label="管理员" value="admin" />
            <el-option label="普通用户" value="user" />
            <el-option label="访客" value="guest" />
          </el-select>
        </el-form-item>
        <el-form-item v-if="!isEditMode" label="密码" prop="password">
          <el-input
            v-model="userForm.password"
            placeholder="请输入密码"
            type="password"
            show-password
          />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-switch v-model="userForm.status" active-value="1" inactive-value="0" />
        </el-form-item>
        <el-form-item label="头像">
          <el-upload
            class="avatar-uploader"
            action="#"
            :show-file-list="false"
            :on-change="handleAvatarChange"
            :before-upload="beforeAvatarUpload"
            :disabled="uploadingAvatar"
          >
            <el-avatar :size="100" :src="userForm.avatar" class="avatar-preview">
              <template v-if="uploadingAvatar">
                <el-icon class="is-loading"><Loading /></el-icon>
              </template>
              <template v-else>
                {{ userForm.username ? userForm.username.charAt(0).toUpperCase() : '+' }}
              </template>
            </el-avatar>
          </el-upload>
          <div class="upload-tip">{{ uploadingAvatar ? '上传中...' : '点击上传头像' }}</div>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="userDialogVisible = false">取消</el-button>
          <el-button type="primary" :loading="savingUser" @click="handleSaveUser">保存</el-button>
        </span>
      </template>
    </el-dialog>

    <!-- 用户详情对话框 -->
    <el-dialog v-model="userDetailDialogVisible" title="用户详情" width="600px" destroy-on-close>
      <el-descriptions :column="2" border>
        <el-descriptions-item label="用户ID">{{ currentUser.userId }}</el-descriptions-item>
        <el-descriptions-item label="用户名">{{ currentUser.username }}</el-descriptions-item>
        <el-descriptions-item label="姓名">{{ currentUser.nickname }}</el-descriptions-item>
        <el-descriptions-item label="邮箱">{{ currentUser.email }}</el-descriptions-item>
        <el-descriptions-item label="手机号">{{ currentUser.phone }}</el-descriptions-item>
        <el-descriptions-item label="角色">
          {{ getRoleName(currentUser.roles?.[0] || 'user') }}
        </el-descriptions-item>
        <el-descriptions-item label="状态">
          {{ currentUser.status === 1 ? '启用' : '禁用' }}
        </el-descriptions-item>
        <el-descriptions-item label="创建时间">{{ currentUser.createTime }}</el-descriptions-item>
        <el-descriptions-item label="最后登录时间">
          {{ currentUser.lastLoginTime }}
        </el-descriptions-item>
        <el-descriptions-item label="头像" :span="2">
          <el-avatar :size="80" :src="currentUser.avatar" class="detail-avatar">
            {{ currentUser.username ? currentUser.username.charAt(0).toUpperCase() : '?' }}
          </el-avatar>
        </el-descriptions-item>
      </el-descriptions>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="userDetailDialogVisible = false">关闭</el-button>
          <el-button type="primary" @click="handleResetPassword">重置密码</el-button>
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
  View,
  Edit,
  Delete,
  Download,
  Loading,
  SwitchButton,
  Check,
  ArrowDown
} from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import userApi from '@/api/system/user'

// 筛选表单
const filterForm = reactive({
  username: '',
  name: '',
  email: '',
  role: '',
  status: ''
})

// 分页配置
interface Pagination {
  currentPage: number
  pageSize: number
  total: number
}

const pagination = reactive<Pagination>({
  currentPage: 1,
  pageSize: 10,
  total: 100
})

// 加载状态
const loading = ref(false)

// 用户列表
const userList = ref<ApiUserInfo[]>([])

// 对话框状态
const userDialogVisible = ref(false)
const userDetailDialogVisible = ref(false)
const isEditMode = ref(false)
const savingUser = ref(false)

// 用户表单
const userForm = reactive({
  userId: '',
  username: '',
  nickname: '',
  email: '',
  phone: '',
  roles: ['user'],
  password: '',
  status: 1,
  avatar: ''
})

// 用户接口定义
import type { UserInfo as ApiUserInfo } from '@/types/api'

// 当前查看的用户
const currentUser = ref<ApiUserInfo>({
  userId: 0,
  username: '',
  nickname: '',
  email: '',
  phone: '',
  avatar: '',
  roles: [],
  permissions: [],
  createTime: '',
  lastLoginTime: '',
  status: 1
})

// 头像上传状态
const uploadingAvatar = ref(false)

// 表单验证规则
import type { FormRules } from 'element-plus'

const userRules: FormRules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 20, message: '用户名长度应在3-20个字符之间', trigger: 'blur' }
  ],
  nickname: [
    { required: true, message: '请输入姓名', trigger: 'blur' },
    { min: 2, max: 20, message: '姓名长度应在2-20个字符之间', trigger: 'blur' }
  ],
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱地址', trigger: 'blur' }
  ],
  phone: [
    { required: true, message: '请输入手机号', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号', trigger: 'blur' }
  ],
  roles: [{ required: true, message: '请选择角色', trigger: 'change' }],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, message: '密码长度至少6个字符', trigger: 'blur' }
  ],
  status: [{ required: true, message: '请选择状态', trigger: 'change' }]
}

// 表单引用
import type { FormInstance } from 'element-plus'

const userFormRef = ref<FormInstance | null>(null)

// 获取角色标签类型
const getRoleTagType = (role: string) => {
  const typeMap: Record<string, 'primary' | 'success' | 'warning' | 'info' | 'danger'> = {
    admin: 'danger',
    user: 'success',
    guest: 'info'
  }
  return typeMap[role] || 'info'
}

// 获取角色名称
const getRoleName = (role: string) => {
  const nameMap: Record<string, string> = {
    admin: '管理员',
    user: '普通用户',
    guest: '访客'
  }
  return nameMap[role] || role
}

// 搜索
const handleSearch = async () => {
  pagination.currentPage = 1
  await loadUserList()
}

// 加载用户列表
const loadUserList = async () => {
  try {
    loading.value = true

    const response = await userApi.getList({
      pageNum: pagination.currentPage,
      pageSize: pagination.pageSize,
      username: filterForm.username,
      status: filterForm.status === 'enabled' ? 1 : filterForm.status === 'disabled' ? 0 : undefined
    })

    userList.value = response.data.list
    pagination.total = response.data.total
  } catch (_error) {
    ElMessage.error('加载用户列表失败')
  } finally {
    loading.value = false
  }
}

// 重置
const handleReset = () => {
  Object.assign(filterForm, {
    username: '',
    name: '',
    email: '',
    role: '',
    status: ''
  })
  handleSearch()
}

// 保存用户
const handleSaveUser = async () => {
  if (!userFormRef.value) return

  try {
    await userFormRef.value.validate()
    savingUser.value = true

    // 准备用户数据
    const userData = {
      ...userForm,
      userId: userForm.userId ? Number(userForm.userId) : 0,
      status: Number(userForm.status)
    }

    if (isEditMode.value) {
      // 更新现有用户
      await userApi.update(userForm.userId.toString(), userData)
    } else {
      // 添加新用户
      await userApi.create(userData)
    }

    ElMessage.success(isEditMode.value ? '编辑用户成功' : '新增用户成功')
    userDialogVisible.value = false
    await loadUserList()
    savingUser.value = false
  } catch (_error) {
    ElMessage.error('保存用户失败')
    savingUser.value = false
  }
}

// 新增用户
const handleAddUser = () => {
  isEditMode.value = false
  Object.assign(userForm, {
    userId: '',
    username: '',
    nickname: '',
    email: '',
    phone: '',
    roles: ['user'],
    password: '',
    status: 1,
    avatar: ''
  })
  userDialogVisible.value = true
}

// 查看用户
const handleViewUser = (row: ApiUserInfo) => {
  currentUser.value = { ...row }
  userDetailDialogVisible.value = true
}

// 编辑用户
const handleEditUser = (row: ApiUserInfo) => {
  isEditMode.value = true
  Object.assign(userForm, {
    userId: row.userId,
    username: row.username,
    nickname: row.nickname,
    email: row.email,
    phone: row.phone,
    roles: row.roles || ['user'],
    status: row.status,
    avatar: row.avatar
  })
  userDialogVisible.value = true
}

// 重置密码
const handleResetPassword = async () => {
  try {
    // 实际项目中调用API重置密码
    // await userApi.resetPassword(currentUser.value.userId.toString())
    ElMessage.success('密码已重置为默认密码: 123456')
    userDetailDialogVisible.value = false
  } catch (_error) {
    ElMessage.error('重置密码失败')
  }
}

// 处理头像上传
const handleAvatarChange = async (file: any) => {
  const isImage = file.raw.type.startsWith('image/')
  const isLt2M = file.raw.size / 1024 / 1024 < 2

  if (!isImage) {
    ElMessage.error('只能上传图片文件!')
    return
  }
  if (!isLt2M) {
    ElMessage.error('图片大小不能超过 2MB!')
    return
  }

  try {
    uploadingAvatar.value = true
    // 实际项目中调用API上传
    // const response = await userApi.uploadAvatar(file.raw)
    // userForm.avatar = response.data.url

    // 本地预览
    const reader = new FileReader()
    reader.onload = e => {
      const result = e.target?.result
      if (typeof result === 'string') {
        userForm.avatar = result
      }
    }
    reader.readAsDataURL(file.raw)

    ElMessage.success('头像上传成功')
  } catch (_error) {
    ElMessage.error('头像上传失败')
  } finally {
    uploadingAvatar.value = false
  }
}

// 头像上传前验证
const beforeAvatarUpload = (file: any) => {
  const isJPG = file.type === 'image/jpeg'
  const isPNG = file.type === 'image/png'
  const isLt2M = file.size / 1024 / 1024 < 2

  if (!isJPG && !isPNG) {
    ElMessage.error('只能上传 JPG/PNG 图片!')
    return false
  }
  if (!isLt2M) {
    ElMessage.error('图片大小不能超过 2MB!')
    return false
  }
  return true
}

// 切换用户状态
const handleToggleStatus = async (row: ApiUserInfo) => {
  try {
    const newStatus = row.status === 1 ? 0 : 1
    // 实际项目中调用API更新状态
    // await userApi.updateStatus(row.userId.toString(), newStatus)

    // 更新本地状态
    row.status = newStatus
    ElMessage.success('用户状态已更新')
  } catch (_error) {
    ElMessage.error('切换用户状态失败')
  }
}

// 删除用户
const handleDeleteUser = async (id: number) => {
  try {
    await ElMessageBox.confirm('确定要删除该用户吗？删除后不可恢复', '删除确认', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    // 实际项目中调用API删除
    // await userApi.delete(id.toString())

    // 从列表中移除
    userList.value = userList.value.filter(u => u.userId !== id)
    ElMessage.success('用户已删除')
  } catch (_error) {
    if (_error !== 'cancel') {
      ElMessage.error('删除用户失败')
    }
  }
}

const handleSizeChange = async (size: number) => {
  pagination.pageSize = size
  await loadUserList()
}

const handleCurrentChange = async (current: number) => {
  pagination.currentPage = current
  await loadUserList()
}

const tableRowClassName = ({ rowIndex }: { rowIndex: number }) => {
  return rowIndex % 2 === 0 ? 'even-row' : 'odd-row'
}

// 检查是否是最近登录
const isRecentLogin = (loginTime: string) => {
  const now = new Date()
  const loginDate = new Date(loginTime)
  if (isNaN(loginDate.getTime())) {
    return false
  }
  const diffTime = Math.abs(now.getTime() - loginDate.getTime())
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  return diffDays <= 7
}

// 导出用户数据
const handleExport = () => {
  try {
    // 导出为CSV文件
    const headers = ['id', 'username', 'name', 'email', 'phone', 'role', 'status', 'createTime']
    const csv = [
      headers.join(','),
      ...userList.value.map(row => headers.map(h => JSON.stringify(row[h] ?? '')).join(','))
    ].join('\n')
    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `用户数据_${new Date().toISOString().split('T')[0]}.csv`
    link.click()
    URL.revokeObjectURL(url)

    ElMessage.success('用户数据已导出')
  } catch (_error) {
    ElMessage.error('导出用户数据失败')
  }
}

// 初始化
onMounted(() => {
  loadUserList()
})
</script>

<style scoped lang="scss">
.user-view {
  padding: 20px;

  // 页面标题
  .page-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
    padding-bottom: 10px;
    border-bottom: 1px solid #ebeef5;

    .page-title {
      font-size: 18px;
      font-weight: 600;
      color: #303133;
      margin: 0;
    }
  }

  // 筛选区域
  .filter-section {
    margin-bottom: 20px;

    .filter-card {
      margin-bottom: 20px;

      .el-card__body {
        padding: 20px;
      }
    }

    .filter-form {
      display: flex;
      align-items: center;
      gap: 15px;
      flex-wrap: wrap;

      .filter-input,
      .filter-select {
        width: 180px;
      }
    }
  }

  // 用户列表区域
  .user-section {
    .user-card {
      .card-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 15px;
        padding-bottom: 10px;
        border-bottom: 1px solid #ebeef5;

        .card-title {
          font-size: 16px;
          font-weight: 600;
          color: #303133;
        }
      }

      .user-table {
        .user-info {
          display: flex;
          align-items: center;
        }

        .user-details {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .username {
          font-weight: 500;
          color: #303133;
        }

        .user-id {
          font-size: 12px;
          color: #909399;
        }

        .action-buttons {
          display: flex;
          gap: 8px;
          align-items: center;
        }

        .action-btn {
          padding: 4px 12px;
          font-size: 12px;
          border-radius: 4px;
        }
      }

      .pagination-container {
        margin-top: 20px;
        display: flex;
        justify-content: flex-end;
      }
    }
  }
}

// 对话框样式
.user-view {
  .avatar-uploader {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;

    .avatar-preview {
      cursor: pointer;
    }

    .upload-tip {
      font-size: 12px;
      color: #909399;
      text-align: center;
    }
  }

  .detail-avatar {
    margin-right: 10px;
  }

  .dialog-footer {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
  }
}

// 响应式设计
@media (max-width: 768px) {
  .user-view {
    padding: 10px;

    .page-header {
      flex-direction: column;
      align-items: flex-start;
      gap: 10px;
    }

    .filter-form {
      flex-direction: column;
      align-items: stretch;
      gap: 10px;

      .filter-input,
      .filter-select {
        width: 100%;
      }

      .el-form-item {
        margin-bottom: 0;
      }
    }

    .user-table {
      .action-buttons {
        flex-direction: column;
        gap: 4px;
      }

      .action-btn {
        width: 100%;
        justify-content: center;
      }
    }

    .pagination-container {
      justify-content: center;
    }
  }
}
</style>
