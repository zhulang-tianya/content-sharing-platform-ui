<template>
  <div class="role-view">
    <!-- 页面标题 -->
    <div class="page-header">
      <h2 class="page-title">角色管理</h2>
      <el-button type="primary" @click="handleAddRole">
        <el-icon><Plus /></el-icon>
        新增角色
      </el-button>
    </div>

    <!-- 筛选条件 -->
    <el-card class="filter-card" shadow="hover">
      <el-form :inline="true" :model="filterForm" class="filter-form" label-width="80px">
        <el-form-item label="角色名称">
          <el-input v-model="filterForm.name" placeholder="请输入角色名称" clearable />
        </el-form-item>
        <el-form-item label="角色代码">
          <el-input v-model="filterForm.code" placeholder="请输入角色代码" clearable />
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

    <!-- 角色列表 -->
    <el-card class="role-card" shadow="hover">
      <el-table :data="roleList" style="width: 100%">
        <el-table-column type="selection" width="55" />
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="name" label="角色名称" min-width="120">
          <template #default="scope">
            <div class="role-info">
              <span class="role-name">{{ scope.row.name }}</span>
              <el-tag
                :type="scope.row.status === 'enabled' ? 'success' : 'warning'"
                size="small"
                class="role-status"
              >
                {{ scope.row.status === 'enabled' ? '启用' : '禁用' }}
              </el-tag>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="code" label="角色代码" width="150" />
        <el-table-column prop="description" label="角色描述" min-width="200" />
        <el-table-column prop="permissionCount" label="权限数量" width="100">
          <template #default="scope">
            <el-tag type="info" size="small">
              {{ scope.row.permissionCount || 0 }}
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
                @click="handleViewRole(scope.row)"
              >
                <el-icon><View /></el-icon>
                查看
              </el-button>
              <el-button
                type="success"
                size="small"
                class="action-btn"
                @click="handleEditRole(scope.row)"
              >
                <el-icon><Edit /></el-icon>
                编辑
              </el-button>
              <el-dropdown class="action-dropdown">
                <el-button size="small" class="action-btn">
                  更多
                  <el-icon class="el-icon--right"><ArrowDown /></el-icon>
                </el-button>
                <template #dropdown>
                  <el-dropdown-menu>
                    <el-dropdown-item @click="handleConfigurePermissions(scope.row)">
                      <el-icon><Setting /></el-icon>
                      权限配置
                    </el-dropdown-item>
                    <el-dropdown-item @click="handleAssignUsers(scope.row)">
                      <el-icon><User /></el-icon>
                      分配用户
                    </el-dropdown-item>
                    <el-dropdown-item @click="handleCopyRole(scope.row)">
                      <el-icon><CopyDocument /></el-icon>
                      复制角色
                    </el-dropdown-item>
                    <el-dropdown-item divided @click="handleToggleStatus(scope.row)">
                      <el-icon>
                        <component :is="scope.row.status === 'enabled' ? SwitchButton : Check" />
                      </el-icon>
                      {{ scope.row.status === 'enabled' ? '禁用角色' : '启用角色' }}
                    </el-dropdown-item>
                    <el-dropdown-item
                      divided
                      style="color: #ef4444"
                      @click="handleDeleteRole(scope.row.id)"
                    >
                      <el-icon><Delete /></el-icon>
                      删除角色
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

    <!-- 新增/编辑角色对话框 -->
    <el-dialog
      v-model="roleDialogVisible"
      :title="isEditMode ? '编辑角色' : '新增角色'"
      width="600px"
      destroy-on-close
    >
      <el-form ref="roleFormRef" :model="roleForm" :rules="roleRules" label-width="120px">
        <el-form-item label="角色名称" prop="name">
          <el-input v-model="roleForm.name" placeholder="请输入角色名称" />
        </el-form-item>
        <el-form-item label="角色代码" prop="code">
          <el-input v-model="roleForm.code" placeholder="请输入角色代码" :disabled="isEditMode" />
        </el-form-item>
        <el-form-item label="角色描述" prop="description">
          <el-input
            v-model="roleForm.description"
            placeholder="请输入角色描述"
            type="textarea"
            :rows="3"
          />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-switch v-model="roleForm.status" active-value="enabled" inactive-value="disabled" />
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="roleDialogVisible = false">取消</el-button>
          <el-button type="primary" :loading="savingRole" @click="handleSaveRole">保存</el-button>
        </span>
      </template>
    </el-dialog>

    <!-- 权限配置对话框 -->
    <el-dialog
      v-model="permissionDialogVisible"
      :title="`${currentRole.name || '角色'}权限配置`"
      width="900px"
      height="70vh"
    >
      <div class="permission-dialog-header">
        <div class="permission-info">
          <span class="role-name">{{ currentRole.name }}</span>
          <span class="permission-count">已选择 {{ selectedPermissions.length }} 项权限</span>
        </div>
        <div class="permission-actions">
          <el-button size="small" @click="handleSelectAll">全选</el-button>
          <el-button size="small" @click="handleClearAll">清空</el-button>
          <el-button
            type="primary"
            size="small"
            :loading="savingPermissions"
            @click="handleSavePermissions"
          >
            保存权限
          </el-button>
        </div>
      </div>
      <div class="permission-config">
        <!-- 权限树 -->
        <el-tree
          ref="permissionTreeRef"
          :data="permissionTree"
          :props="permissionTreeProps"
          show-checkbox
          node-key="id"
          :default-expand-all="true"
          :default-checked-keys="defaultCheckedPermissions"
          class="permission-tree"
          @check-change="handlePermissionCheck"
        >
          <template #default="{ node: _node, data }">
            <div class="permission-node" :class="{ 'permission-category': !data.code }">
              <span class="permission-name">{{ data.name }}</span>
              <span v-if="data.code" class="permission-code">{{ data.code }}</span>
            </div>
          </template>
        </el-tree>
      </div>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="permissionDialogVisible = false">取消</el-button>
          <el-button type="primary" :loading="savingPermissions" @click="handleSavePermissions">
            保存权限
          </el-button>
        </span>
      </template>
    </el-dialog>

    <!-- 角色分配用户对话框 -->
    <el-dialog
      v-model="userAssignDialogVisible"
      :title="`${currentRole.name || '角色'}用户分配`"
      width="800px"
    >
      <div class="user-assign-config">
        <!-- 用户搜索 -->
        <el-form :inline="true" :model="userAssignSearchForm" class="user-search-form">
          <el-form-item label="用户名称">
            <el-input
              v-model="userAssignSearchForm.name"
              placeholder="请输入用户名称"
              clearable
              @keyup.enter="loadUnassignedUsers"
            />
          </el-form-item>
          <el-form-item label="用户账号">
            <el-input
              v-model="userAssignSearchForm.username"
              placeholder="请输入用户账号"
              clearable
              @keyup.enter="loadUnassignedUsers"
            />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="loadUnassignedUsers">
              <el-icon><Search /></el-icon>
              搜索
            </el-button>
          </el-form-item>
        </el-form>

        <!-- 未分配用户 -->
        <div class="user-assign-section">
          <h4 class="section-title">待分配用户</h4>
          <el-table
            ref="unassignedUserTableRef"
            :data="unassignedUsers"
            style="width: 100%"
            height="300px"
          >
            <el-table-column type="selection" width="55" />
            <el-table-column prop="id" label="ID" width="80" />
            <el-table-column prop="username" label="用户账号" width="150" />
            <el-table-column prop="name" label="用户名称" min-width="120" />
            <el-table-column prop="email" label="邮箱" min-width="180" />
            <el-table-column prop="phone" label="手机号" width="150" />
          </el-table>
        </div>

        <!-- 已分配用户 -->
        <div class="user-assign-section">
          <h4 class="section-title">已分配用户</h4>
          <el-table
            ref="assignedUserTableRef"
            :data="assignedUsers"
            style="width: 100%"
            height="300px"
          >
            <el-table-column type="selection" width="55" />
            <el-table-column prop="id" label="ID" width="80" />
            <el-table-column prop="username" label="用户账号" width="150" />
            <el-table-column prop="name" label="用户名称" min-width="120" />
            <el-table-column prop="email" label="邮箱" min-width="180" />
            <el-table-column prop="phone" label="手机号" width="150" />
          </el-table>
        </div>

        <!-- 操作按钮 -->
        <div class="user-assign-actions">
          <el-button type="primary" @click="handleAddUsersToRole">
            <el-icon><ArrowRight /></el-icon>
            添加到角色
          </el-button>
          <el-button type="danger" @click="handleRemoveUsersFromRole">
            <el-icon><ArrowLeft /></el-icon>
            从角色移除
          </el-button>
        </div>
      </div>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="userAssignDialogVisible = false">关闭</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElLoading, ElMessageBox } from 'element-plus'
import {
  Plus,
  Search,
  RefreshRight,
  View,
  Edit,
  Delete,
  Setting,
  Check,
  SwitchButton,
  ArrowRight,
  ArrowLeft,
  User,
  CopyDocument,
  ArrowDown
} from '@element-plus/icons-vue'

// 响应式数据
const filterForm = reactive({
  name: '',
  code: '',
  status: ''
})

const pagination = reactive({
  currentPage: 1,
  pageSize: 10,
  total: 100
})

// 角色接口定义
interface RoleItem {
  id: number
  name: string
  code: string
  description: string
  status: string
  createTime: string
  updateTime: string
  userCount?: number
  permissionCount?: number
}

const roleList = ref<RoleItem[]>([])
const permissionDialogVisible = ref(false)
const roleDialogVisible = ref(false)
const userAssignDialogVisible = ref(false)
const currentRole = ref<RoleItem>({
  id: 0,
  name: '',
  code: '',
  description: '',
  status: 'enabled',
  createTime: '',
  updateTime: ''
})
const permissionTree = ref([])
const permissionTreeRef = ref(null)
const defaultCheckedPermissions = ref([])
const selectedPermissions = ref([])
const isEditMode = ref(false)
const savingRole = ref(false)
const savingPermissions = ref(false)

// 用户分配相关数据
const userAssignSearchForm = reactive({
  name: '',
  username: ''
})
const unassignedUsers = ref([])
const assignedUsers = ref([])
const unassignedUserTableRef = ref(null)
const assignedUserTableRef = ref(null)

// 角色表单
const roleForm = reactive({
  id: 0,
  name: '',
  code: '',
  description: '',
  status: 'enabled'
})

// 表单验证规则
const roleRules = {
  name: [
    { required: true, message: '请输入角色名称', trigger: 'blur' },
    { min: 2, max: 20, message: '角色名称长度应在2-20个字符之间', trigger: 'blur' }
  ],
  code: [
    { required: true, message: '请输入角色代码', trigger: 'blur' },
    { min: 2, max: 30, message: '角色代码长度应在2-30个字符之间', trigger: 'blur' },
    { pattern: /^[a-zA-Z0-9_]+$/, message: '角色代码只能包含字母、数字和下划线', trigger: 'blur' }
  ],
  description: [{ max: 100, message: '角色描述长度不能超过100个字符', trigger: 'blur' }]
}

// 表单引用
const roleFormRef = ref(null)

// 权限树配置
const permissionTreeProps = {
  children: 'children',
  label: 'name'
}

// 加载角色列表
const loadRoleList = async () => {
  try {
    const loading = ElLoading.service({ fullscreen: true, text: '加载中...' })

    // 实际项目中这里会调用API获取角色数据
    // const response = await roleApi.getList({
    //   page: pagination.currentPage,
    //   pageSize: pagination.pageSize,
    //   ...filterForm
    // })
    // roleList.value = response.data.list
    // pagination.total = response.data.total

    // 模拟数据
    roleList.value = [
      {
        id: 1,
        name: '超级管理员',
        code: 'admin',
        status: 'enabled',
        description: '系统最高权限',
        permissionCount: 20,
        createTime: '2026-01-01 00:00:00',
        updateTime: '2026-01-01 00:00:00'
      },
      {
        id: 2,
        name: '系统管理员',
        code: 'system_admin',
        status: 'enabled',
        description: '系统管理权限',
        permissionCount: 15,
        createTime: '2026-01-01 00:00:00',
        updateTime: '2026-01-01 00:00:00'
      },
      {
        id: 3,
        name: '普通用户',
        code: 'user',
        status: 'enabled',
        description: '普通用户权限',
        permissionCount: 8,
        createTime: '2026-01-01 00:00:00',
        updateTime: '2026-01-01 00:00:00'
      }
    ]

    loading.close()
  } catch (_error) {
    ElMessage.error('加载角色列表失败')
  }
}

// 加载权限树
const loadPermissionTree = async roleId => {
  try {
    // 实际项目中这里会调用API获取权限数据
    // const response = await roleApi.getPermissionTree()
    // permissionTree.value = response.data

    // 模拟数据
    permissionTree.value = [
      {
        id: 'system',
        name: '系统管理',
        code: '',
        children: [
          {
            id: 'system:user:list',
            name: '用户列表',
            code: 'system:user:list'
          },
          {
            id: 'system:user:add',
            name: '新增用户',
            code: 'system:user:add'
          },
          {
            id: 'system:user:edit',
            name: '编辑用户',
            code: 'system:user:edit'
          },
          {
            id: 'system:user:delete',
            name: '删除用户',
            code: 'system:user:delete'
          },
          {
            id: 'system:role:list',
            name: '角色列表',
            code: 'system:role:list'
          },
          {
            id: 'system:role:add',
            name: '新增角色',
            code: 'system:role:add'
          },
          {
            id: 'system:role:edit',
            name: '编辑角色',
            code: 'system:role:edit'
          },
          {
            id: 'system:role:delete',
            name: '删除角色',
            code: 'system:role:delete'
          },
          {
            id: 'system:menu:list',
            name: '菜单列表',
            code: 'system:menu:list'
          },
          {
            id: 'system:menu:add',
            name: '新增菜单',
            code: 'system:menu:add'
          },
          {
            id: 'system:menu:edit',
            name: '编辑菜单',
            code: 'system:menu:edit'
          },
          {
            id: 'system:menu:delete',
            name: '删除菜单',
            code: 'system:menu:delete'
          }
        ]
      },
      {
        id: 'content',
        name: '内容管理',
        code: '',
        children: [
          {
            id: 'content:list',
            name: '内容列表',
            code: 'content:list'
          },
          {
            id: 'content:add',
            name: '新增内容',
            code: 'content:add'
          },
          {
            id: 'content:edit',
            name: '编辑内容',
            code: 'content:edit'
          },
          {
            id: 'content:delete',
            name: '删除内容',
            code: 'content:delete'
          },
          {
            id: 'content:category:list',
            name: '分类列表',
            code: 'content:category:list'
          },
          {
            id: 'content:category:add',
            name: '新增分类',
            code: 'content:category:add'
          },
          {
            id: 'content:category:edit',
            name: '编辑分类',
            code: 'content:category:edit'
          },
          {
            id: 'content:category:delete',
            name: '删除分类',
            code: 'content:category:delete'
          }
        ]
      }
    ]

    // 加载角色已有权限
    loadRolePermissions(roleId)
  } catch (_error) {
    ElMessage.error('加载权限树失败')
  }
}

// 加载角色已有权限
const loadRolePermissions = async roleId => {
  try {
    // 实际项目中这里会调用API获取角色权限
    // const response = await roleApi.getRolePermissions(roleId)
    // defaultCheckedPermissions.value = response.data.map(p => p.id)
    // selectedPermissions.value = [...defaultCheckedPermissions.value]

    // 模拟数据
    if (roleId === '1') {
      // 超级管理员拥有所有权限
      const allPermissions = []
      const collectPermissions = tree => {
        tree.forEach(item => {
          if (item.code) {
            allPermissions.push(item.id)
          }
          if (item.children) {
            collectPermissions(item.children)
          }
        })
      }
      collectPermissions(permissionTree.value)
      defaultCheckedPermissions.value = allPermissions
      selectedPermissions.value = [...allPermissions]
    } else if (roleId === '2') {
      // 系统管理员拥有系统管理权限
      defaultCheckedPermissions.value = [
        'system:user:list',
        'system:user:add',
        'system:user:edit',
        'system:user:delete',
        'system:role:list',
        'system:role:add',
        'system:role:edit',
        'system:role:delete',
        'system:menu:list',
        'system:menu:add',
        'system:menu:edit',
        'system:menu:delete'
      ]
      selectedPermissions.value = [...defaultCheckedPermissions.value]
    } else if (roleId === '3') {
      // 普通用户拥有内容管理权限
      defaultCheckedPermissions.value = [
        'content:list',
        'content:add',
        'content:edit',
        'content:delete'
      ]
      selectedPermissions.value = [...defaultCheckedPermissions.value]
    } else {
      defaultCheckedPermissions.value = []
      selectedPermissions.value = []
    }
  } catch (_error) {
    ElMessage.error('加载角色权限失败')
  }
}

// 搜索
const handleSearch = () => {
  pagination.currentPage = 1
  loadRoleList()
}

// 重置
const handleReset = () => {
  Object.assign(filterForm, {
    name: '',
    code: '',
    status: ''
  })
  handleSearch()
}

// 处理新增角色
const handleAddRole = () => {
  isEditMode.value = false
  Object.assign(roleForm, {
    id: 0,
    name: '',
    code: '',
    description: '',
    status: 'enabled'
  })
  roleDialogVisible.value = true
}

// 处理查看角色
const handleViewRole = row => {
  currentRole.value = row
  Object.assign(roleForm, {
    id: row.id,
    name: row.name,
    code: row.code,
    description: row.description,
    status: row.status
  })
  isEditMode.value = true
  roleDialogVisible.value = true
}

// 处理编辑角色
const handleEditRole = row => {
  currentRole.value = row
  Object.assign(roleForm, {
    id: row.id,
    name: row.name,
    code: row.code,
    description: row.description,
    status: row.status
  })
  isEditMode.value = true
  roleDialogVisible.value = true
}

// 保存角色
const handleSaveRole = async () => {
  if (!roleFormRef.value) return

  try {
    await roleFormRef.value.validate()
    savingRole.value = true

    // 实际项目中这里会调用API保存角色
    // let response
    // if (isEditMode.value) {
    //   response = await roleApi.update(roleForm.id, roleForm)
    // } else {
    //   response = await roleApi.create(roleForm)
    // }

    // 模拟保存成功
    setTimeout(() => {
      if (isEditMode.value) {
        // 更新现有角色
        const index = roleList.value.findIndex(r => r.id === roleForm.id)
        if (index !== -1) {
          roleList.value[index] = {
            ...roleForm,
            permissionCount: roleList.value[index].permissionCount,
            createTime: roleList.value[index].createTime,
            updateTime: new Date().toLocaleString('zh-CN')
          }
        }
      } else {
        // 添加新角色
        const newRole = {
          ...roleForm,
          id: roleList.value.length + 1,
          permissionCount: 0,
          createTime: new Date().toLocaleString('zh-CN'),
          updateTime: new Date().toLocaleString('zh-CN')
        }
        roleList.value.unshift(newRole)
      }

      ElMessage.success(isEditMode.value ? '编辑角色成功' : '新增角色成功')
      roleDialogVisible.value = false
      savingRole.value = false
    }, 500)
  } catch (_error) {
    ElMessage.error('保存角色失败')
    savingRole.value = false
  }
}

// 处理切换角色状态
const handleToggleStatus = async row => {
  try {
    // 实际项目中这里会调用API切换角色状态
    // await roleApi.updateStatus(row.id, row.status === 'enabled' ? 'disabled' : 'enabled')

    // 模拟切换成功
    row.status = row.status === 'enabled' ? 'disabled' : 'enabled'
    ElMessage.success('角色状态已更新')
  } catch (_error) {
    ElMessage.error('切换角色状态失败')
  }
}

// 处理复制角色
const handleCopyRole = async row => {
  try {
    // 实际项目中这里会调用API复制角色
    // const response = await roleApi.copy(row.id)
    // roleList.value.unshift(response.data)

    // 模拟复制成功
    const newRole = {
      ...row,
      id: (roleList.value.length + 1).toString(),
      name: `${row.name}_copy`,
      code: `${row.code}_copy`,
      createTime: new Date().toLocaleString('zh-CN'),
      updateTime: new Date().toLocaleString('zh-CN')
    }
    roleList.value.unshift(newRole)
    ElMessage.success('角色复制成功')
  } catch (_error) {
    ElMessage.error('复制角色失败')
  }
}

// 处理删除角色
const handleDeleteRole = async id => {
  try {
    await ElMessageBox.confirm('确定要删除该角色吗？删除后不可恢复', '删除确认', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    // 实际项目中调用API删除
    // await roleApi.delete(id)

    // 模拟删除成功
    roleList.value = roleList.value.filter(r => r.id !== id)
    ElMessage.success('角色已删除')
  } catch (_error) {
    if (_error !== 'cancel') {
      ElMessage.error('删除角色失败')
    }
  }
}

// 处理配置权限
const handleConfigurePermissions = row => {
  currentRole.value = row
  permissionDialogVisible.value = true
  loadPermissionTree(row.id)
}

// 处理分配用户
const handleAssignUsers = row => {
  currentRole.value = row
  userAssignDialogVisible.value = true
  loadUnassignedUsers()
  loadAssignedUsers(row.id)
}

// 加载未分配用户
const loadUnassignedUsers = async () => {
  try {
    // 实际项目中这里会调用API获取未分配用户
    // const response = await roleApi.getUnassignedUsers(currentRole.value.id, userAssignSearchForm)
    // unassignedUsers.value = response.data

    // 模拟数据
    unassignedUsers.value = [
      {
        id: '4',
        username: 'user4',
        name: '用户4',
        email: 'user4@example.com',
        phone: '13800138004'
      },
      {
        id: '5',
        username: 'user5',
        name: '用户5',
        email: 'user5@example.com',
        phone: '13800138005'
      }
    ]
  } catch (_error) {
    ElMessage.error('加载未分配用户失败')
  }
}

// 加载已分配用户
const loadAssignedUsers = async roleId => {
  try {
    // 实际项目中这里会调用API获取已分配用户
    // const response = await roleApi.getAssignedUsers(roleId)
    // assignedUsers.value = response.data

    // 模拟数据
    if (roleId === '1') {
      assignedUsers.value = [
        {
          id: '1',
          username: 'admin',
          name: '管理员',
          email: 'admin@example.com',
          phone: '13800138001'
        }
      ]
    } else if (roleId === '2') {
      assignedUsers.value = [
        {
          id: '2',
          username: 'system',
          name: '系统用户',
          email: 'system@example.com',
          phone: '13800138002'
        }
      ]
    } else if (roleId === '3') {
      assignedUsers.value = [
        {
          id: '3',
          username: 'user3',
          name: '用户3',
          email: 'user3@example.com',
          phone: '13800138003'
        }
      ]
    } else {
      assignedUsers.value = []
    }
  } catch (_error) {
    ElMessage.error('加载已分配用户失败')
  }
}

// 添加用户到角色
const handleAddUsersToRole = async () => {
  if (!unassignedUserTableRef.value) return

  const selectedRows = unassignedUserTableRef.value.selection
  if (!selectedRows || selectedRows.length === 0) {
    ElMessage.warning('请选择要添加的用户')
    return
  }

  try {
    // 实际项目中这里会调用API添加用户到角色
    // await roleApi.addUsersToRole(currentRole.value.id, selectedRows.map(user => user.id))

    // 模拟添加成功
    selectedRows.forEach(user => {
      assignedUsers.value.push(user)
      unassignedUsers.value = unassignedUsers.value.filter(u => u.id !== user.id)
    })

    ElMessage.success('用户添加成功')
  } catch (_error) {
    ElMessage.error('添加用户失败')
  }
}

// 从角色移除用户
const handleRemoveUsersFromRole = async () => {
  if (!assignedUserTableRef.value) return

  const selectedRows = assignedUserTableRef.value.selection
  if (!selectedRows || selectedRows.length === 0) {
    ElMessage.warning('请选择要移除的用户')
    return
  }

  try {
    // 实际项目中这里会调用API从角色移除用户
    // await roleApi.removeUsersFromRole(currentRole.value.id, selectedRows.map(user => user.id))

    // 模拟移除成功
    selectedRows.forEach(user => {
      unassignedUsers.value.push(user)
      assignedUsers.value = assignedUsers.value.filter(u => u.id !== user.id)
    })

    ElMessage.success('用户移除成功')
  } catch (_error) {
    ElMessage.error('移除用户失败')
  }
}

// 处理权限勾选
const handlePermissionCheck = (data, checked, indeterminate) => {
  if (data.code) {
    if (checked) {
      if (!selectedPermissions.value.includes(data.id)) {
        selectedPermissions.value.push(data.id)
      }
    } else {
      const index = selectedPermissions.value.indexOf(data.id)
      if (index > -1) {
        selectedPermissions.value.splice(index, 1)
      }
    }
  }
}

// 处理全选权限
const handleSelectAll = () => {
  if (!permissionTreeRef.value) return

  const allPermissionIds = []
  const collectPermissions = tree => {
    tree.forEach(item => {
      if (item.code) {
        allPermissionIds.push(item.id)
      }
      if (item.children) {
        collectPermissions(item.children)
      }
    })
  }
  collectPermissions(permissionTree.value)

  permissionTreeRef.value.setCheckedKeys(allPermissionIds)
  selectedPermissions.value = [...allPermissionIds]
}

// 处理清空权限
const handleClearAll = () => {
  if (!permissionTreeRef.value) return

  permissionTreeRef.value.setCheckedKeys([])
  selectedPermissions.value = []
}

// 处理保存权限
const handleSavePermissions = async () => {
  if (!permissionTreeRef.value) return

  try {
    savingPermissions.value = true
    const checkedKeys = permissionTreeRef.value.getCheckedKeys()
    const halfCheckedKeys = permissionTreeRef.value.getHalfCheckedKeys()
    const allPermissionIds = [...checkedKeys, ...halfCheckedKeys]

    // 调用API保存权限
    // await roleApi.updatePermissions(currentRole.value.id, allPermissionIds)

    // 模拟保存成功
    await new Promise(resolve => setTimeout(resolve, 500))

    ElMessage.success('权限配置保存成功')
    permissionDialogVisible.value = false

    // 更新角色权限数量
    const index = roleList.value.findIndex(r => r.id === currentRole.value.id)
    if (index !== -1) {
      roleList.value[index].permissionCount = allPermissionIds.length
    }
  } catch (_error) {
    ElMessage.error('保存权限失败')
  } finally {
    savingPermissions.value = false
  }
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
  loadRoleList()
})
</script>

<style scoped lang="scss">
// 导入变量
@use '@/styles/variables.scss' as *;

.role-view {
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

    .el-button--primary {
      background: linear-gradient(135deg, #27a9e2 0%, #1976d2 100%);
      border: none;
      box-shadow: 0 4px 12px rgba(39, 169, 226, 0.3);
      transition: all 0.3s ease;

      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 6px 16px rgba(39, 169, 226, 0.4);
      }

      &:active {
        transform: translateY(0);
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

  .role-card {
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

      .role-info {
        display: flex;
        align-items: center;
        gap: $spacing-sm;
        justify-content: space-between;

        .role-name {
          flex: 1;
          font-weight: 500;
          color: #2c3e50;
        }

        .role-status {
          border-radius: 12px;
          font-size: 12px;
          padding: 2px 12px;
          font-weight: 500;
        }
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

  /* 权限配置对话框样式 */
  .permission-config {
    height: 60vh;
    overflow: auto;
    border-radius: $border-radius-lg;
    border: 1px solid #e2e8f0;
    background: linear-gradient(135deg, #f8fafc 0%, #ffffff 100%);
    box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.05);

    .permission-tree {
      --el-tree-node-hover-bg-color: rgba(39, 169, 226, 0.1);
      --el-tree-node-expand-icon-color: #64748b;
      --el-tree-node-indent: 24px;

      .el-tree-node {
        transition: all 0.3s ease;

        &:hover {
          transform: translateX(2px);
        }
      }

      .el-tree-node__content {
        height: 52px;
        align-items: center;
        padding: 0 24px;
        border-radius: 8px;
        transition: all 0.3s ease;
        margin: 0 8px;

        &:hover {
          background-color: rgba(39, 169, 226, 0.1);
          box-shadow: 0 2px 8px rgba(39, 169, 226, 0.1);
        }
      }

      .permission-node {
        display: flex;
        justify-content: space-between;
        align-items: center;
        width: 100%;
        padding: 0 12px;
        transition: all 0.3s ease;

        .permission-name {
          flex: 1;
          font-size: 14px;
          color: #334155;
          font-weight: 500;
          transition: all 0.3s ease;
        }

        .permission-code {
          font-size: 12px;
          color: #64748b;
          background-color: #f1f5f9;
          padding: 4px 16px;
          border-radius: 16px;
          font-family: monospace;
          white-space: nowrap;
          transition: all 0.3s ease;
          border: 1px solid transparent;

          &:hover {
            background-color: #e2e8f0;
            border-color: #cbd5e1;
          }
        }

        &.permission-category {
          .permission-name {
            font-weight: 600;
            color: #0f172a;
            font-size: 15px;
            padding: 6px 12px;
            background-color: rgba(39, 169, 226, 0.08);
            border-radius: 6px;
            margin-right: 12px;
          }

          .permission-code {
            display: none;
          }
        }
      }

      .el-checkbox {
        --el-checkbox-checked-bg-color: #27a9e2;
        --el-checkbox-checked-border-color: #27a9e2;
        --el-checkbox-hover-bg-color: rgba(39, 169, 226, 0.1);
        margin-right: 12px;

        .el-checkbox__inner {
          transition: all 0.3s ease;

          &:hover {
            transform: scale(1.05);
          }
        }
      }
    }
  }

  /* 自定义滚动条样式 */
  .permission-config::-webkit-scrollbar {
    width: 8px;
  }

  .permission-config::-webkit-scrollbar-track {
    background: #f1f5f9;
    border-radius: 4px;
    margin: 8px 0;
  }

  .permission-config::-webkit-scrollbar-thumb {
    background: #cbd5e1;
    border-radius: 4px;
    transition: all 0.3s ease;
  }

  .permission-config::-webkit-scrollbar-thumb:hover {
    background: #94a3b8;
    transform: scaleX(1.2);
  }

  /* 权限配置对话框头部信息 */
  .permission-dialog-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: $spacing-lg;
    padding-bottom: $spacing-md;
    border-bottom: 1px solid #e2e8f0;

    .permission-info {
      display: flex;
      align-items: center;
      gap: $spacing-md;

      .role-name {
        font-size: 16px;
        font-weight: 600;
        color: #2c3e50;
      }

      .permission-count {
        font-size: 14px;
        color: #64748b;
        background-color: #f1f5f9;
        padding: 4px 12px;
        border-radius: 12px;
      }
    }

    .permission-actions {
      display: flex;
      gap: $spacing-sm;

      .el-button {
        border-radius: $border-radius-base;
        font-size: 12px;
        padding: 6px 16px;

        &--primary {
          background: linear-gradient(135deg, #27a9e2 0%, #1976d2 100%);
          border: none;
        }
      }
    }
  }

  /* 权限类别分组样式 */
  .permission-category-group {
    margin: $spacing-lg 0;
    padding: $spacing-lg;
    background: rgba(39, 169, 226, 0.05);
    border-radius: $border-radius-lg;
    border-left: 4px solid #27a9e2;

    .category-title {
      font-size: 15px;
      font-weight: 600;
      color: #0f172a;
      margin-bottom: $spacing-md;
      display: flex;
      align-items: center;
      gap: $spacing-sm;

      .el-icon {
        color: #27a9e2;
      }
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

  // 动画效果
  .el-dialog {
    border-radius: $border-radius-base;
    overflow: hidden;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
    animation: dialogFadeIn 0.3s ease-out;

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

  // 用户分配相关样式
  .user-assign-config {
    .user-search-form {
      margin-bottom: $spacing-lg;
      padding: $spacing-md;
      background: #f8f9fa;
      border-radius: $border-radius-base;
      border: 1px solid #e9ecef;

      .el-form-item {
        margin-bottom: 0;

        .el-input {
          border-radius: $border-radius-base;
          transition: all 0.3s ease;

          &:hover {
            box-shadow: 0 0 0 2px rgba(255, 193, 7, 0.2);
          }

          &.is-focus {
            box-shadow: 0 0 0 3px rgba(255, 193, 7, 0.3);
          }
        }
      }

      .el-button--primary {
        background: linear-gradient(135deg, #ffc107 0%, #fd7e14 100%);
        border: none;
        box-shadow: 0 3px 8px rgba(255, 193, 7, 0.3);

        &:hover {
          box-shadow: 0 5px 12px rgba(255, 193, 7, 0.4);
        }
      }
    }

    .user-assign-section {
      margin-bottom: $spacing-lg;

      .section-title {
        font-size: 16px;
        font-weight: 600;
        color: #495057;
        margin-bottom: $spacing-md;
        padding-bottom: $spacing-sm;
        border-bottom: 2px solid #e9ecef;
      }

      .el-table {
        border-radius: $border-radius-base;
        overflow: hidden;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);

        th {
          background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
          font-weight: 600;
          color: #495057;
          padding: 12px;
        }

        td {
          padding: 10px 12px;
          transition: background-color 0.2s ease;

          &:hover {
            background-color: rgba(255, 193, 7, 0.05);
          }
        }
      }
    }

    .user-assign-actions {
      display: flex;
      justify-content: center;
      gap: $spacing-lg;
      margin-top: $spacing-lg;
      padding-top: $spacing-lg;
      border-top: 1px solid #e9ecef;

      .el-button {
        min-width: 120px;
        padding: 10px 24px;
        font-weight: 500;
        transition: all 0.3s ease;

        &:hover {
          transform: translateY(-2px);
        }

        &--primary {
          background: linear-gradient(135deg, #27a9e2 0%, #1976d2 100%);
          border: none;
          box-shadow: 0 4px 12px rgba(39, 169, 226, 0.3);
        }

        &--danger {
          background: linear-gradient(135deg, #dc3545 0%, #c82333 100%);
          border: none;
          box-shadow: 0 4px 12px rgba(220, 53, 69, 0.3);
        }
      }
    }
  }
}

// 动画定义
@keyframes dialogFadeIn {
  from {
    opacity: 0;
    transform: scale(0.9) translateY(-20px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}
</style>
