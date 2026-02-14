<template>
  <div class="user-view">
    <!-- 页面标题 -->
    <div class="page-header">
      <div class="header-content">
        <h1 class="page-title">用户管理</h1>
        <p class="page-description">管理系统用户账号，包括新增、编辑、禁用和删除操作</p>
      </div>
      <el-button
type="primary"
:icon="Plus"
class="add-user-btn"
@click="handleAddUser">
        新增用户
      </el-button>
    </div>

    <!-- 筛选条件 -->
    <div class="filter-section">
      <el-card class="filter-card" shadow="hover">
        <el-form :inline="true" :model="filterForm" class="filter-form" label-width="80px">
          <el-form-item label="用户名">
            <el-input
v-model="filterForm.username"
placeholder="请输入用户名"
clearable
class="filter-input" />
          </el-form-item>
          <el-form-item label="姓名">
            <el-input
v-model="filterForm.name"
placeholder="请输入姓名"
clearable
class="filter-input" />
          </el-form-item>
          <el-form-item label="邮箱">
            <el-input
v-model="filterForm.email"
placeholder="请输入邮箱"
clearable
class="filter-input" />
          </el-form-item>
          <el-form-item label="角色">
            <el-select
v-model="filterForm.role"
placeholder="请选择角色"
clearable
class="filter-select"
popper-append-to-body>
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
popper-append-to-body>
              <el-option label="启用" value="enabled" />
              <el-option label="禁用" value="disabled" />
            </el-select>
          </el-form-item>
          <el-form-item>
            <el-button
type="primary"
:icon="Search"
class="search-btn"
@click="handleSearch">
              搜索
            </el-button>
            <el-button :icon="RefreshRight" class="reset-btn" @click="handleReset">
              重置
            </el-button>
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
              <el-icon><Download /></el-icon> 导出
            </el-button>
          </div>
        </div>
        
        <el-table 
          :data="userList" 
          style="width: 100%" 
          class="user-table"
          :row-class-name="tableRowClassName"
        >
          <el-table-column type="selection" width="55" />
          <el-table-column prop="id" label="ID" width="80" />
          <el-table-column prop="username" label="用户名" min-width="120">
            <template #default="scope">
              <div class="user-info">
                <el-avatar :src="scope.row.avatar" :size="36" class="user-avatar">
                  {{ scope.row.username.charAt(0).toUpperCase() }}
                </el-avatar>
                <div class="user-details">
                  <span class="username">{{ scope.row.username }}</span>
                  <span class="user-id">#{{ scope.row.id }}</span>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column prop="name" label="姓名" width="120" />
          <el-table-column prop="email" label="邮箱" width="200" />
          <el-table-column prop="phone" label="手机号" width="150" />
          <el-table-column prop="role" label="角色" width="120">
            <template #default="scope">
              <el-tag :type="getRoleTagType(scope.row.role)" class="role-tag">
                {{ getRoleName(scope.row.role) }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="status" label="状态" width="100">
            <template #default="scope">
              <el-tag :type="scope.row.status === 'enabled' ? 'success' : 'warning'" class="status-tag">
                {{ scope.row.status === 'enabled' ? '启用' : '禁用' }}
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
          <el-table-column label="操作" min-width="280" fixed="right">
            <template #default="scope">
              <div class="action-buttons">
                <el-button
type="primary"
size="small"
class="action-btn view-btn"
@click="handleViewUser(scope.row)">
                  <el-icon><View /></el-icon> 查看
                </el-button>
                <el-button
type="success"
size="small"
class="action-btn edit-btn"
@click="handleEditUser(scope.row)">
                  <el-icon><Edit /></el-icon> 编辑
                </el-button>
                <el-button
                  :type="scope.row.status === 'enabled' ? 'warning' : 'success'"
                  size="small"
                  class="action-btn status-btn"
                  @click="handleToggleStatus(scope.row)"
                >
                  <el-icon>{{ scope.row.status === 'enabled' ? 'SwitchButton' : 'Check' }}</el-icon>
                  {{ scope.row.status === 'enabled' ? '禁用' : '启用' }}
                </el-button>
                <el-button
type="danger"
size="small"
class="action-btn delete-btn"
@click="handleDeleteUser(scope.row.id)">
                  <el-icon><Delete /></el-icon> 删除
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
      <el-form
ref="userFormRef"
:model="userForm"
:rules="userRules"
label-width="100px">
        <el-form-item label="用户名" prop="username">
          <el-input v-model="userForm.username" placeholder="请输入用户名" :disabled="isEditMode" />
        </el-form-item>
        <el-form-item label="姓名" prop="name">
          <el-input v-model="userForm.name" placeholder="请输入姓名" />
        </el-form-item>
        <el-form-item label="邮箱" prop="email">
          <el-input v-model="userForm.email" placeholder="请输入邮箱" type="email" />
        </el-form-item>
        <el-form-item label="手机号" prop="phone">
          <el-input v-model="userForm.phone" placeholder="请输入手机号" />
        </el-form-item>
        <el-form-item label="角色" prop="role">
          <el-select v-model="userForm.role" placeholder="请选择角色" popper-append-to-body>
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
show-password />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-switch v-model="userForm.status" active-value="enabled" inactive-value="disabled" />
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
    <el-dialog
      v-model="userDetailDialogVisible"
      title="用户详情"
      width="600px"
      destroy-on-close
    >
      <el-descriptions :column="2" border>
        <el-descriptions-item label="用户ID">{{ currentUser.id }}</el-descriptions-item>
        <el-descriptions-item label="用户名">{{ currentUser.username }}</el-descriptions-item>
        <el-descriptions-item label="姓名">{{ currentUser.name }}</el-descriptions-item>
        <el-descriptions-item label="邮箱">{{ currentUser.email }}</el-descriptions-item>
        <el-descriptions-item label="手机号">{{ currentUser.phone }}</el-descriptions-item>
        <el-descriptions-item label="角色">{{ getRoleName(currentUser.role) }}</el-descriptions-item>
        <el-descriptions-item label="状态">{{ currentUser.status === 'enabled' ? '启用' : '禁用' }}</el-descriptions-item>
        <el-descriptions-item label="创建时间">{{ currentUser.createTime }}</el-descriptions-item>
        <el-descriptions-item label="最后登录时间">{{ currentUser.lastLoginTime }}</el-descriptions-item>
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
  Plus, Search, RefreshRight, View, Edit, Delete, Download, Loading 
} from '@element-plus/icons-vue'
import { ElMessage, ElLoading, ElMessageBox } from 'element-plus'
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

// 用户列表
const userList = ref<UserInfo[]>([
  {
    id: 1,
    username: 'admin',
    name: '管理员',
    email: 'admin@example.com',
    phone: '13800138000',
    role: 'admin',
    status: 'enabled',
    avatar: '',
    createTime: '2026-01-01 00:00:00',
    lastLoginTime: '2026-02-08 14:30:00'
  },
  {
    id: 2,
    username: 'user1',
    name: '用户1',
    email: 'user1@example.com',
    phone: '13800138001',
    role: 'user',
    status: 'enabled',
    avatar: '',
    createTime: '2026-01-02 00:00:00',
    lastLoginTime: '2026-02-07 10:00:00'
  },
  {
    id: 3,
    username: 'user2',
    name: '用户2',
    email: 'user2@example.com',
    phone: '13800138002',
    role: 'user',
    status: 'disabled',
    avatar: '',
    createTime: '2026-01-03 00:00:00',
    lastLoginTime: '2026-02-06 09:00:00'
  }
])

// 对话框状态
const userDialogVisible = ref(false)
const userDetailDialogVisible = ref(false)
const isEditMode = ref(false)
const savingUser = ref(false)

// 用户表单
const userForm = reactive({
  id: '',
  username: '',
  name: '',
  email: '',
  phone: '',
  role: 'user',
  password: '',
  status: 'enabled',
  avatar: ''
})

// 用户接口定义
interface UserInfo {
  id: number
  username: string
  name: string
  email: string
  phone: string
  role: string
  status: string
  avatar: string
  createTime: string
  lastLoginTime: string
}

// 当前查看的用户
const currentUser = ref<UserInfo>({
  id: 0,
  username: '',
  name: '',
  email: '',
  phone: '',
  role: '',
  status: 'enabled',
  avatar: '',
  createTime: '',
  lastLoginTime: ''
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
  name: [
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
  role: [
    { required: true, message: '请选择角色', trigger: 'change' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, message: '密码长度至少6个字符', trigger: 'blur' }
  ],
  status: [
    { required: true, message: '请选择状态', trigger: 'change' }
  ]
}

// 表单引用
const userFormRef = ref(null)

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
    const loading = ElLoading.service({ fullscreen: true, text: '加载中...' })
    
    const response = await userApi.getList({
      pageNum: pagination.currentPage,
      pageSize: pagination.pageSize,
      username: filterForm.username,
      status: filterForm.status === 'enabled' ? 1 : filterForm.status === 'disabled' ? 0 : undefined
    })
    
    userList.value = response.data.list
    pagination.total = response.data.total
    
    loading.close()
  } catch (_error) {
    ElMessage.error('加载用户列表失败')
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
      id: userForm.id ? Number(userForm.id) : 0
    }
    
    let response
    if (isEditMode.value) {
      // 更新现有用户
      response = await userApi.update(userForm.id.toString(), userData)
    } else {
      // 添加新用户
      response = await userApi.create(userData)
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
    id: '',
    username: '',
    name: '',
    email: '',
    phone: '',
    role: 'user',
    password: '',
    status: 'enabled',
    avatar: ''
  })
  userDialogVisible.value = true
}

// 查看用户
const handleViewUser = (row) => {
  currentUser.value = { ...row }
  userDetailDialogVisible.value = true
}

// 编辑用户
const handleEditUser = (row) => {
  isEditMode.value = true
  Object.assign(userForm, {
    id: row.id,
    username: row.username,
    name: row.name,
    email: row.email,
    phone: row.phone,
    role: row.role,
    status: row.status,
    avatar: row.avatar
  })
  userDialogVisible.value = true
}



// 重置密码
const handleResetPassword = async () => {
  try {
    await userApi.resetPassword(currentUser.value.id.toString())
    ElMessage.success('密码已重置为默认密码: 123456')
    userDetailDialogVisible.value = false
  } catch (_error) {
    ElMessage.error('重置密码失败')
  }
}

// 处理头像上传
const handleAvatarChange = async (file) => {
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
    reader.onload = (e) => {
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
const beforeAvatarUpload = (file) => {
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
const handleToggleStatus = async (row) => {
  try {
    const newStatus = row.status === 'enabled' ? 0 : 1
    await userApi.updateStatus(row.id.toString(), newStatus)
    
    // 更新本地状态
    row.status = row.status === 'enabled' ? 'disabled' : 'enabled'
    ElMessage.success('用户状态已更新')
  } catch (_error) {
    ElMessage.error('切换用户状态失败')
  }
}

// 删除用户
const handleDeleteUser = async (id) => {
  try {
    await ElMessageBox.confirm('确定要删除该用户吗？删除后不可恢复', '删除确认', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    // 实际项目中调用API删除
    // await userApi.delete(id.toString())
    
    // 从列表中移除
    userList.value = userList.value.filter(u => u.id !== id)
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
      ...userList.value.map(row => 
        headers.map(h => JSON.stringify(row[h] ?? '')).join(',')
      )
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
// 导入变量
@use '@/styles/variables.scss' as *;

// 自定义字体
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Poppins:wght@500;600;700&display=swap');

.user-view {
  padding: 24px;
  min-height: 100vh;
  background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;

  // 页面标题
  .page-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 32px;
    padding-bottom: 20px;
    border-bottom: 1px solid rgba(0, 0, 0, 0.08);
    position: relative;

    // 装饰元素
    &::after {
      content: '';
      position: absolute;
      bottom: -1px;
      left: 0;
      width: 80px;
      height: 3px;
      background: linear-gradient(90deg, #3b82f6, #1d4ed8);
      border-radius: 3px;
    }

    .header-content {
      flex: 1;
    }

    .page-title {
      font-size: 32px;
      font-weight: 700;
      color: #1e293b;
      margin: 0 0 12px;
      font-family: 'Poppins', sans-serif;
      letter-spacing: -0.02em;
    }

    .page-description {
      font-size: 15px;
      color: #64748b;
      margin: 0;
      line-height: 1.5;
      max-width: 600px;
    }

    .add-user-btn {
      padding: 14px 28px;
      font-size: 15px;
      font-weight: 600;
      border-radius: 10px;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      box-shadow: 0 4px 16px rgba(59, 130, 246, 0.3);
      background: linear-gradient(135deg, #3b82f6, #2563eb);
      border: none;

      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 25px rgba(59, 130, 246, 0.4);
        background: linear-gradient(135deg, #2563eb, #1d4ed8);
      }

      &:active {
        transform: translateY(0);
      }
    }
  }

  // 筛选区域
  .filter-section {
    margin-bottom: 28px;

    .filter-card {
      border-radius: 16px;
      overflow: hidden;
      box-shadow: 0 6px 20px rgba(0, 0, 0, 0.08);
      border: none;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      background: #ffffff;

      &:hover {
        box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
        transform: translateY(-2px);
      }

      .el-card__body {
        padding: 28px;
      }
    }

    .filter-form {
      display: flex;
      align-items: center;
      gap: 20px;
      flex-wrap: wrap;

      .filter-input,
      .filter-select {
        width: 200px;
        border-radius: 10px;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

        .el-input__wrapper {
          border-radius: 10px;
          border: 1px solid #e2e8f0;
          background: #f8fafc;
          padding: 8px 16px;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

          &:focus-within {
            border-color: #3b82f6;
            box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
            background: #ffffff;
          }
        }

        .el-select__wrapper {
          border-radius: 10px;
          border: 1px solid #e2e8f0;
          background: #f8fafc;
          padding: 8px 16px;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

          &:focus-within {
            border-color: #3b82f6;
            box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
            background: #ffffff;
          }
        }

        .el-input__inner,
        .el-select__placeholder {
          font-size: 14px;
          color: #64748b;
        }
      }

      .search-btn,
      .reset-btn {
        padding: 12px 24px;
        border-radius: 10px;
        font-size: 14px;
        font-weight: 600;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        border: none;
      }

      .search-btn {
        background: linear-gradient(135deg, #3b82f6, #2563eb);
        box-shadow: 0 4px 16px rgba(59, 130, 246, 0.3);

        &:hover {
          transform: translateY(-1px);
          box-shadow: 0 6px 20px rgba(59, 130, 246, 0.4);
          background: linear-gradient(135deg, #2563eb, #1d4ed8);
        }
      }

      .reset-btn {
        background: #f1f5f9;
        color: #64748b;

        &:hover {
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          background: #e2e8f0;
          color: #334155;
        }
      }
    }
  }

  // 用户列表区域
  .user-section {
    .user-card {
      border-radius: 16px;
      overflow: hidden;
      box-shadow: 0 6px 20px rgba(0, 0, 0, 0.08);
      border: none;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      background: #ffffff;

      &:hover {
        box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
        transform: translateY(-2px);
      }

      .el-card__body {
        padding: 0;
      }

      .card-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 24px 32px;
        border-bottom: 1px solid #f1f5f9;
        background: #f8fafc;

        .card-title {
          font-size: 20px;
          font-weight: 600;
          color: #1e293b;
          font-family: 'Poppins', sans-serif;
        }

        .card-actions {
          display: flex;
          gap: 12px;
        }

        .el-button {
          padding: 10px 20px;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 500;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

          &:hover {
            transform: translateY(-1px);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
          }
        }
      }

      .user-table {
        border-radius: 0;

        .el-table__header-wrapper {
          background: #f8fafc;
          border-bottom: 1px solid #f1f5f9;
        }

        .el-table__header th {
          font-weight: 600;
          color: #334155;
          padding: 20px 16px;
          background: #f8fafc;
          font-size: 14px;
          text-align: left;
        }

        .el-table__body td {
          padding: 20px 16px;
          border-bottom: 1px solid #f1f5f9;
          font-size: 14px;
          color: #475569;
        }

        .el-table__row {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          border-left: 3px solid transparent;

          &:hover {
            background: #f8fafc;
            border-left-color: #3b82f6;
            transform: translateX(4px);
          }
        }

        .even-row {
          background: #ffffff;
        }

        .odd-row {
          background: #fefefe;
        }

        .user-info {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .user-avatar {
          background: linear-gradient(135deg, #3b82f6, #8b5cf6);
          color: #ffffff;
          font-weight: 600;
          box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          width: 48px;
          height: 48px;
          font-size: 18px;

          &:hover {
            transform: scale(1.1) rotate(5deg);
            box-shadow: 0 6px 20px rgba(59, 130, 246, 0.4);
          }
        }

        .user-details {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .username {
          font-weight: 600;
          color: #1e293b;
          font-size: 15px;
        }

        .user-id {
          font-size: 12px;
          color: #94a3b8;
          background: #f1f5f9;
          padding: 2px 8px;
          border-radius: 12px;
          align-self: flex-start;
        }

        .role-tag,
        .status-tag {
          border-radius: 16px;
          font-size: 13px;
          padding: 4px 16px;
          font-weight: 600;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .role-tag {
          &[type="danger"] {
            background: #fee2e2;
            color: #dc2626;
          }
          &[type="success"] {
            background: #dcfce7;
            color: #16a34a;
          }
          &[type="info"] {
            background: #dbeafe;
            color: #2563eb;
          }
        }

        .status-tag {
          &[type="success"] {
            background: #dcfce7;
            color: #16a34a;
          }
          &[type="warning"] {
            background: #fef3c7;
            color: #d97706;
          }
        }

        .last-login-recent {
          color: #16a34a;
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          gap: 4px;

          &::before {
            content: '';
            width: 6px;
            height: 6px;
            background: #16a34a;
            border-radius: 50%;
            animation: pulse 2s infinite;
          }
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 1;
            transform: scale(1);
          }
          50% {
            opacity: 0.7;
            transform: scale(1.2);
          }
        }

        .action-buttons {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
          align-items: center;
        }

        .action-btn {
          padding: 8px 16px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 500;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          border: none;
          display: inline-flex;
          align-items: center;
          gap: 4px;

          &:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 16px rgba(0, 0, 0, 0.15);
          }

          &:active {
            transform: translateY(0);
          }
        }

        .view-btn {
          background: #dbeafe;
          color: #2563eb;
          box-shadow: 0 2px 8px rgba(37, 99, 235, 0.3);

          &:hover {
            background: #bfdbfe;
            box-shadow: 0 4px 12px rgba(37, 99, 235, 0.4);
          }
        }

        .edit-btn {
          background: #dcfce7;
          color: #16a34a;
          box-shadow: 0 2px 8px rgba(22, 163, 74, 0.3);

          &:hover {
            background: #bbf7d0;
            box-shadow: 0 4px 12px rgba(22, 163, 74, 0.4);
          }
        }

        .status-btn {
          box-shadow: 0 2px 8px rgba(217, 119, 6, 0.3);

          &[type="warning"] {
            background: #fef3c7;
            color: #d97706;

            &:hover {
              background: #fde68a;
              box-shadow: 0 4px 12px rgba(217, 119, 6, 0.4);
            }
          }

          &[type="success"] {
            background: #dcfce7;
            color: #16a34a;

            &:hover {
              background: #bbf7d0;
              box-shadow: 0 4px 12px rgba(22, 163, 74, 0.4);
            }
          }
        }

        .delete-btn {
          background: #fee2e2;
          color: #dc2626;
          box-shadow: 0 2px 8px rgba(220, 38, 38, 0.3);

          &:hover {
            background: #fecaca;
            box-shadow: 0 4px 12px rgba(220, 38, 38, 0.4);
          }
        }
      }

      .pagination-container {
        display: flex;
        justify-content: flex-end;
        align-items: center;
        padding: 24px 32px;
        border-top: 1px solid #f1f5f9;
        background: #f8fafc;

        .pagination {
          display: flex;
          align-items: center;
          gap: 8px;

          .el-pagination__sizes,
          .el-pagination__total {
            margin-right: 16px;
            font-size: 14px;
            color: #64748b;
            font-weight: 500;
          }

          .el-pagination__prev,
          .el-pagination__next,
          .el-pagination__item {
            border-radius: 8px;
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            border: 1px solid #e2e8f0;
            background: #ffffff;
            padding: 8px 12px;

            &:hover {
              color: #3b82f6;
              border-color: #3b82f6;
              background: #f8fafc;
              transform: translateY(-1px);
            }
          }

          .el-pagination__item.is-active {
            background: #3b82f6;
            border-color: #3b82f6;
            color: #ffffff;
            font-weight: 600;

            &:hover {
              background: #2563eb;
              border-color: #2563eb;
              transform: translateY(-1px);
            }
          }
        }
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
    gap: 12px;

    .avatar-preview {
      cursor: pointer;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

      &:hover {
        transform: scale(1.05);
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
      }
    }

    .upload-tip {
      font-size: 12px;
      color: $text-color-secondary;
      text-align: center;
    }
  }

  .detail-avatar {
    background: linear-gradient(135deg, $primary-color, $primary-dark);
    color: #ffffff;
    font-weight: 600;
    box-shadow: 0 4px 16px rgba(64, 158, 255, 0.3);
  }

  .dialog-footer {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
  }
}

// 响应式设计
@media (max-width: 1200px) {
  .user-view {
    .filter-form {
      .filter-input,
      .filter-select {
        width: 160px;
      }
    }

    .user-table {
      .action-buttons {
        gap: 4px;
      }

      .action-btn {
        padding: 4px 8px;
        font-size: 11px;
      }
    }
  }
}

@media (max-width: 768px) {
  .user-view {
    padding: 16px;

    .page-header {
      flex-direction: column;
      align-items: flex-start;
      gap: 16px;

      .add-user-btn {
        align-self: stretch;
      }
    }

    .filter-form {
      flex-direction: column;
      align-items: stretch;
      gap: 12px;

      .filter-input,
      .filter-select {
        width: 100%;
      }

      .el-form-item {
        margin-bottom: 0;
      }
    }

    .user-table {
      .el-table__body td {
        padding: 12px;
      }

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

    .el-dialog {
      width: 95% !important;
      margin: 10px auto !important;
    }

    .avatar-uploader {
      .avatar-preview {
        width: 80px !important;
        height: 80px !important;
      }
    }

    .detail-avatar {
      width: 60px !important;
      height: 60px !important;
    }
  }
}
</style>