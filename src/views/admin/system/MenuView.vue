<template>
  <div class="menu-view">
    <!-- 页面标题 -->
    <div class="page-header">
      <h2 class="page-title">菜单管理</h2>
      <div class="header-actions">
        <el-button type="success" @click="handleExportMenu">
          <el-icon><Download /></el-icon>
          导出
        </el-button>
        <el-button type="info" @click="handleImportMenu">
          <el-icon><Upload /></el-icon>
          导入
        </el-button>
        <el-button type="primary" @click="handleAddMenu">
          <el-icon><Plus /></el-icon>
          新增菜单
        </el-button>
      </div>
    </div>

    <!-- 主容器 -->
    <div class="menu-container">
      <!-- 左侧菜单树 -->
      <el-card class="menu-tree-card" shadow="hover" style="width: 300px">
        <template #header>
          <div class="card-header">
            <span>菜单列表</span>
            <el-button link @click="refreshMenuTree">
              <el-icon><Refresh /></el-icon>
              刷新
            </el-button>
          </div>
        </template>
        <el-tree
          :data="menuTree"
          :props="treeProps"
          :expand-on-click-node="false"
          node-key="id"
          :default-expand-all="true"
          @node-click="handleNodeClick"
          @node-contextmenu="handleNodeContextMenu"
        >
          <template #default="{ node: _node, data }">
            <div class="menu-node">
              <el-icon v-if="data.icon && iconMap[data.icon]" size="16">
                <component :is="iconMap[data.icon]" />
              </el-icon>
              <span class="menu-name">{{ data.name }}</span>
              <el-tag
                :type="data.status === 'enabled' ? 'success' : 'danger'"
                size="small"
                class="menu-status"
              >
                {{ data.status === 'enabled' ? '启用' : '禁用' }}
              </el-tag>
            </div>
          </template>
        </el-tree>
      </el-card>

      <!-- 右侧菜单详情 -->
      <el-card class="menu-detail-card" shadow="hover" style="flex: 1; margin-left: 20px">
        <template #header>
          <div class="card-header">
            <span>{{ currentMenu.id ? '编辑菜单' : '新增菜单' }}</span>
          </div>
        </template>
        <el-form ref="menuFormRef" :model="menuForm" :rules="menuRules" label-width="120px">
          <!-- 菜单基本信息 -->
          <el-form-item label="菜单名称" prop="name">
            <el-input v-model="menuForm.name" placeholder="请输入菜单名称" />
          </el-form-item>

          <el-form-item label="菜单类型" prop="type">
            <el-radio-group v-model="menuForm.type">
              <el-radio label="menu">菜单</el-radio>
              <el-radio label="button">按钮</el-radio>
            </el-radio-group>
          </el-form-item>

          <el-form-item label="父级菜单" prop="parentId">
            <el-select
              v-model="menuForm.parentId"
              placeholder="请选择父级菜单"
              popper-append-to-body
            >
              <el-option label="顶级菜单" value="0" />
              <el-option
                v-for="menu in flatMenuList"
                :key="menu.id"
                :label="getMenuPath(menu)"
                :value="menu.id"
                :disabled="menu.id === currentMenu.id"
              />
            </el-select>
          </el-form-item>

          <el-form-item label="路由地址" prop="path">
            <el-input v-model="menuForm.path" placeholder="请输入路由地址" />
          </el-form-item>

          <el-form-item label="组件路径" prop="component">
            <el-input v-model="menuForm.component" placeholder="请输入组件路径" />
          </el-form-item>

          <el-form-item label="权限标识" prop="permission">
            <el-input v-model="menuForm.permission" placeholder="请输入权限标识" />
          </el-form-item>

          <el-form-item label="菜单图标" prop="icon">
            <el-input v-model="menuForm.icon" placeholder="请输入图标名称" />
          </el-form-item>

          <el-form-item label="排序" prop="sort">
            <el-input-number v-model="menuForm.sort" :min="0" :max="999" :step="1" />
          </el-form-item>

          <el-form-item label="状态" prop="status">
            <el-switch v-model="menuForm.status" active-value="enabled" inactive-value="disabled" />
          </el-form-item>

          <el-form-item label="是否显示" prop="visible">
            <el-switch v-model="menuForm.visible" />
          </el-form-item>

          <el-form-item label="是否缓存" prop="cache">
            <el-switch v-model="menuForm.cache" />
          </el-form-item>

          <el-form-item label="菜单备注">
            <el-input v-model="menuForm.remark" type="textarea" placeholder="请输入菜单备注" />
          </el-form-item>

          <el-form-item>
            <el-button type="primary" :loading="submitting" @click="handleSubmit">保存</el-button>
            <el-button @click="handleCancel">取消</el-button>
            <el-button v-if="currentMenu.id" type="danger" @click="handleDeleteMenu">
              删除
            </el-button>
          </el-form-item>
        </el-form>
      </el-card>
    </div>

    <!-- 右键菜单 -->
    <el-dropdown
      ref="contextMenu"
      :show-timeout="0"
      trigger="contextmenu"
      @command="handleContextMenuCommand"
    >
      <span class="d-none">右键菜单</span>
      <template #dropdown>
        <el-dropdown-menu>
          <el-dropdown-item command="add">
            <el-icon><Plus /></el-icon>
            新增子菜单
          </el-dropdown-item>
          <el-dropdown-item command="edit">
            <el-icon><Edit /></el-icon>
            编辑
          </el-dropdown-item>
          <el-dropdown-item command="copy">
            <el-icon><DocumentCopy /></el-icon>
            复制
          </el-dropdown-item>
          <el-dropdown-item command="moveUp">
            <el-icon><Top /></el-icon>
            上移
          </el-dropdown-item>
          <el-dropdown-item command="moveDown">
            <el-icon><Bottom /></el-icon>
            下移
          </el-dropdown-item>
          <el-dropdown-item divided command="delete">
            <el-icon><Delete /></el-icon>
            删除
          </el-dropdown-item>
        </el-dropdown-menu>
      </template>
    </el-dropdown>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import {
  Plus,
  Refresh,
  Download,
  Upload,
  House,
  Setting,
  User,
  Avatar,
  Menu,
  DataAnalysis,
  DocumentCopy,
  Operation
} from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'

// 响应式数据
const menuTree = ref([])
const flatMenuList = ref([])
const currentMenu = ref({ id: '' })
const submitting = ref(false)
const contextMenu = ref(null)
const contextMenuData = ref(null)

// 树配置
const treeProps = {
  children: 'children',
  label: 'name'
}

// 图标映射
const iconMap = {
  House: House,
  Setting: Setting,
  User: User,
  Avatar: Avatar,
  Menu: Menu,
  DataAnalysis: DataAnalysis,
  DocumentCopy: DocumentCopy,
  Operation: Operation,
  Download: Download,
  Upload: Upload,
  Plus: Plus,
  Refresh: Refresh
}

// 响应式数据
const menuForm = reactive({
  id: '',
  name: '',
  type: 'menu',
  parentId: '0',
  path: '',
  component: '',
  permission: '',
  icon: '',
  sort: 0,
  status: 'enabled',
  visible: true,
  cache: false,
  remark: ''
})

import type { FormRules } from 'element-plus'

// 表单验证规则
const menuRules: FormRules = {
  name: [
    { required: true, message: '请输入菜单名称', trigger: 'blur' },
    { min: 1, max: 50, message: '菜单名称长度应在1-50个字符之间', trigger: 'blur' }
  ],
  path: [{ required: true, message: '请输入路由地址', trigger: 'blur' }],
  component: [{ required: true, message: '请输入组件路径', trigger: 'blur' }],
  sort: [
    { required: true, message: '请输入排序值', trigger: 'blur' },
    { type: 'number', message: '排序值必须为数字', trigger: 'blur' }
  ]
}

// 表单引用
const menuFormRef = ref(null)

// 计算属性：扁平化菜单列表
const flattenMenu = (menuList, parentPath = '') => {
  menuList.forEach(menu => {
    flatMenuList.value.push(menu)
    if (menu.children && menu.children.length > 0) {
      flattenMenu(menu.children, parentPath + menu.name + ' / ')
    }
  })
}

// 获取菜单完整路径
const getMenuPath = menu => {
  const getPath = currentMenu => {
    if (!currentMenu.parentId || currentMenu.parentId === '0') {
      return currentMenu.name
    }
    const parent = flatMenuList.value.find(item => item.id === currentMenu.parentId)
    if (parent) {
      return getPath(parent) + ' / ' + currentMenu.name
    }
    return currentMenu.name
  }
  return getPath(menu)
}

// 加载菜单树
const loadMenuTree = async () => {
  try {
    // 实际项目中这里会调用API获取菜单数据
    // const response = await request.get('/menu/list')
    // menuTree.value = response.data

    // 模拟数据
    menuTree.value = [
      {
        id: '1',
        name: '仪表盘',
        type: 'menu',
        parentId: '0',
        path: '/admin/dashboard',
        component: 'views/admin/DashboardView.vue',
        permission: '',
        icon: 'House',
        sort: 1,
        status: 'enabled',
        visible: true,
        cache: true,
        remark: '系统仪表盘'
      },
      {
        id: '2',
        name: '系统管理',
        type: 'menu',
        parentId: '0',
        path: '/admin/system',
        component: '',
        permission: '',
        icon: 'Setting',
        sort: 2,
        status: 'enabled',
        visible: true,
        cache: false,
        remark: '系统管理模块',
        children: [
          {
            id: '2-1',
            name: '用户管理',
            type: 'menu',
            parentId: '2',
            path: '/admin/system/user',
            component: 'views/admin/system/UserView.vue',
            permission: 'system:user:list',
            icon: 'User',
            sort: 1,
            status: 'enabled',
            visible: true,
            cache: false,
            remark: '用户管理'
          },
          {
            id: '2-2',
            name: '角色管理',
            type: 'menu',
            parentId: '2',
            path: '/admin/system/role',
            component: 'views/admin/system/RoleView.vue',
            permission: 'system:role:list',
            icon: 'Avatar',
            sort: 2,
            status: 'enabled',
            visible: true,
            cache: false,
            remark: '角色管理'
          },
          {
            id: '2-3',
            name: '菜单管理',
            type: 'menu',
            parentId: '2',
            path: '/admin/system/menu',
            component: 'views/admin/system/MenuView.vue',
            permission: 'system:menu:list',
            icon: 'Menu',
            sort: 3,
            status: 'enabled',
            visible: true,
            cache: false,
            remark: '菜单管理'
          }
        ]
      }
    ]

    // 重置扁平化菜单列表
    flatMenuList.value = []
    flattenMenu(menuTree.value)
  } catch (_error) {}
}

// 刷新菜单树
const refreshMenuTree = () => {
  loadMenuTree()
}

// 处理节点点击
const handleNodeClick = data => {
  currentMenu.value = data
  // 填充表单数据
  Object.assign(menuForm, data)
}

// 处理节点右键菜单
const handleNodeContextMenu = (event, data) => {
  event.preventDefault()
  contextMenuData.value = data
  // 显示右键菜单
  contextMenu.value.toggle(event)
}

// 处理右键菜单命令
const handleContextMenuCommand = command => {
  const data = contextMenuData.value
  switch (command) {
    case 'add':
      // 新增子菜单
      resetForm()
      menuForm.parentId = data.id
      break
    case 'edit':
      // 编辑菜单
      handleNodeClick(data)
      break
    case 'copy':
      // 复制菜单
      handleCopyMenu(data)
      break
    case 'moveUp':
      // 上移菜单
      handleMoveMenu(data, 'up')
      break
    case 'moveDown':
      // 下移菜单
      handleMoveMenu(data, 'down')
      break
    case 'delete':
      // 删除菜单
      handleDeleteMenu(data.id)
      break
  }
}

// 处理新增菜单
const handleAddMenu = () => {
  resetForm()
  currentMenu.value = { id: '' }
}

// 重置表单
const resetForm = () => {
  if (menuFormRef.value) {
    menuFormRef.value.resetFields()
  }
  Object.assign(menuForm, {
    id: '',
    name: '',
    type: 'menu',
    parentId: '0',
    path: '',
    component: '',
    permission: '',
    icon: '',
    sort: 0,
    status: 'enabled',
    visible: true,
    cache: false,
    remark: ''
  })
}

// 处理提交
const handleSubmit = async () => {
  if (!menuFormRef.value) return

  try {
    await menuFormRef.value.validate()
    submitting.value = true

    // 实际项目中这里会调用API保存菜单
    // const response = menuForm.id
    //   ? await request.put('/menu/update', menuForm)
    //   : await request.post('/menu/add', menuForm)

    // 模拟保存成功
    setTimeout(() => {
      loadMenuTree()
      resetForm()
      currentMenu.value = { id: '' }
      submitting.value = false
    }, 500)
  } catch (_error) {
    submitting.value = false
  }
}

// 处理取消
const handleCancel = () => {
  resetForm()
  currentMenu.value = { id: '' }
}

// 处理删除菜单
const handleDeleteMenu = async (id: string | MouseEvent = currentMenu.value.id) => {
  // 处理MouseEvent参数
  if (id instanceof MouseEvent) {
    id = currentMenu.value.id
  }

  if (!id) return

  try {
    await ElMessageBox.confirm('确定要删除该菜单吗？删除后不可恢复', '删除确认', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    // 实际项目中调用API删除
    // await menuApi.delete(id)
    ElMessage.success('删除成功')
    loadMenuTree()
    resetForm()
    currentMenu.value = { id: '' }
  } catch (_error) {
    if (_error !== 'cancel') {
      ElMessage.error('删除失败')
    }
  }
}

// 处理复制菜单
const handleCopyMenu = data => {
  resetForm()
  Object.assign(menuForm, {
    id: '',
    name: `${data.name} 副本`,
    type: data.type,
    parentId: data.parentId,
    path: `${data.path}/copy`,
    component: data.component,
    permission: '',
    icon: data.icon,
    sort: data.sort + 1,
    status: data.status,
    visible: data.visible,
    cache: data.cache,
    remark: `复制自 ${data.name}`
  })
  currentMenu.value = { id: '' }
}

// 处理移动菜单
const handleMoveMenu = (data, direction) => {
  // 实际项目中这里会调用API调整菜单排序
  loadMenuTree()
}

// 处理导出菜单
const handleExportMenu = async () => {
  try {
    // 导出为JSON文件
    const json = JSON.stringify(menuTree.value, null, 2)
    const blob = new Blob([json], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `菜单数据_${new Date().toISOString().split('T')[0]}.json`
    link.click()
    URL.revokeObjectURL(url)

    ElMessage.success('菜单数据导出成功')
  } catch (_error) {
    ElMessage.error('导出菜单失败')
  }
}

// 处理导入菜单
const handleImportMenu = () => {
  // 显示导入对话框
  ElMessage.info('导入功能开发中')
}

// 初始化
onMounted(() => {
  loadMenuTree()
})
</script>

<style scoped lang="scss">
// 导入变量
@use '@/styles/variables.scss' as *;

.menu-view {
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

  .menu-container {
    display: flex;
    gap: 20px;
    min-height: calc(100vh - 200px);
  }

  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px 20px;
    background-color: #f8fafc;
    border-bottom: 1px solid #e2e8f0;

    span {
      font-size: 16px;
      font-weight: 600;
      color: #334155;
    }
  }

  .menu-tree-card,
  .menu-detail-card {
    border-radius: 12px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
    transition: box-shadow 0.3s ease;
    background: #ffffff;
    overflow: hidden;

    &:hover {
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }
  }

  .menu-tree-card {
    width: 300px;
    flex-shrink: 0;

    .el-card__body {
      padding: 0;
      height: calc(100vh - 250px);
      overflow: auto;
    }

    .el-tree {
      --el-tree-node-hover-bg-color: #f1f5f9;
      --el-tree-node-expand-icon-color: #64748b;

      .el-tree-node__content {
        height: 48px;
        align-items: center;
        padding: 0 20px;
        border-radius: 6px;
        transition: all 0.2s ease;

        &:hover {
          background-color: #f1f5f9;
        }
      }
    }
  }

  .menu-detail-card {
    flex: 1;
    min-width: 0;

    .el-card__body {
      padding: 24px;
      height: calc(100vh - 250px);
      overflow: auto;
    }

    .el-form {
      max-width: 800px;

      .el-form-item {
        margin-bottom: 20px;

        .el-form-item__label {
          font-weight: 500;
          color: #334155;
        }

        .el-input__wrapper,
        .el-select__wrapper,
        .el-textarea__inner {
          border-radius: 8px;
        }

        .el-radio-group {
          display: flex;
          gap: 20px;

          .el-radio {
            font-size: 14px;
          }
        }
      }

      .el-button {
        border-radius: 8px;
        transition: all 0.2s ease;

        &:hover {
          transform: translateY(-1px);
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
        }

        & + & {
          margin-left: 12px;
        }
      }
    }
  }

  .menu-node {
    display: flex;
    align-items: center;
    gap: 12px;
    width: 100%;

    .menu-name {
      flex: 1;
      font-weight: 500;
      color: #334155;
      font-size: 14px;
    }

    .menu-status {
      margin-left: auto;
      border-radius: 12px;
      font-size: 12px;
      padding: 2px 12px;
      font-weight: 500;
    }
  }

  .d-none {
    display: none;
  }
}
</style>
