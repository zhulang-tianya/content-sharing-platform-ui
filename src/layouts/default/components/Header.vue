<template>
  <header class="app-header">
    <div class="header-left">
      <button class="collapse-btn" @click="toggleCollapsed">
        <el-icon :size="20">
          <Fold v-if="!collapsed" />
          <Expand v-else />
        </el-icon>
      </button>

      <Breadcrumb v-if="showBreadcrumb" />
    </div>

    <div class="header-right">
      <div class="header-actions">
        <el-tooltip content="搜索" placement="bottom">
          <button class="action-btn" @click="showSearch = true">
            <el-icon :size="18"><Search /></el-icon>
          </button>
        </el-tooltip>

        <el-tooltip content="全屏" placement="bottom">
          <button class="action-btn" @click="toggleFullscreen">
            <el-icon :size="18">
              <FullScreen v-if="!isFullscreen" />
              <Close v-else />
            </el-icon>
          </button>
        </el-tooltip>

        <el-tooltip content="风格设置" placement="bottom">
          <button
            class="action-btn"
            @click="
              () => {
                showStyleDrawer = true
                console.log('showStyleDrawer:', showStyleDrawer)
              }
            "
          >
            <el-icon :size="18"><Brush /></el-icon>
          </button>
        </el-tooltip>

        <el-tooltip
          :content="getNotificationCount > 0 ? `${getNotificationCount} 条通知` : '通知'"
          placement="bottom"
        >
          <button class="action-btn notification-btn" @click="navigateToNotification">
            <el-badge :value="getNotificationCount" :hidden="getNotificationCount === 0" :max="99">
              <el-icon :size="18"><Bell /></el-icon>
            </el-badge>
          </button>
        </el-tooltip>
      </div>

      <el-divider direction="vertical" class="header-divider" />

      <el-dropdown trigger="click" @command="handleUserCommand">
        <div class="user-dropdown">
          <el-avatar :size="32" class="user-avatar">
            <el-icon><User /></el-icon>
          </el-avatar>
          <div class="user-info">
            <span class="user-name">{{ username }}</span>
            <span class="user-role">管理员</span>
          </div>
          <el-icon class="dropdown-arrow"><ArrowDown /></el-icon>
        </div>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item command="profile">
              <el-icon><User /></el-icon>
              <span>个人中心</span>
            </el-dropdown-item>
            <el-dropdown-item command="settings">
              <el-icon><Setting /></el-icon>
              <span>账户设置</span>
            </el-dropdown-item>
            <el-dropdown-item divided command="logout">
              <el-icon><SwitchButton /></el-icon>
              <span>退出登录</span>
            </el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>

    <el-dialog
      v-model="showSearch"
      title="全局搜索"
      width="520px"
      :show-close="false"
      class="search-dialog"
    >
      <el-input
        v-model="searchKeyword"
        placeholder="搜索菜单、功能、数据..."
        :prefix-icon="Search"
        size="large"
        clearable
        autofocus
      />
    </el-dialog>

    <!-- 风格设置抽屉 -->
    <StyleDrawer :visible="showStyleDrawer" @update:visible="value => (showStyleDrawer = value)" />
  </header>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessageBox } from 'element-plus'
import {
  Search,
  Bell,
  User,
  Setting,
  SwitchButton,
  ArrowDown,
  FullScreen,
  Close,
  Expand,
  Fold,
  Brush
} from '@element-plus/icons-vue'
import { useUserStore } from '@/stores/modules/user'
import Breadcrumb from './Breadcrumb.vue'
import StyleDrawer from '@/components/StyleDrawer/StyleDrawer.vue'

interface HeaderProps {
  collapsed?: boolean
  showBreadcrumb?: boolean
}

const props = withDefaults(defineProps<HeaderProps>(), {
  collapsed: false,
  showBreadcrumb: true
})

const emit = defineEmits<{
  'toggle-collapsed': []
}>()

const router = useRouter()
const userStore = useUserStore()

const username = computed(() => userStore.getUserInfo?.nickname || '管理员')
const getNotificationCount = computed(() => 3)

const isFullscreen = ref(false)
const showSearch = ref(false)
const showStyleDrawer = ref(false)
const searchKeyword = ref('')

function toggleCollapsed() {
  emit('toggle-collapsed')
}

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen()
    isFullscreen.value = true
  } else {
    document.exitFullscreen()
    isFullscreen.value = false
  }
}

// 跳转到通知中心
function navigateToNotification() {
  router.push('/admin/notification')
}

async function handleUserCommand(command: string) {
  switch (command) {
    case 'profile':
      router.push('/admin/profile')
      break
    case 'settings':
      router.push('/admin/settings')
      break
    case 'logout':
      try {
        await ElMessageBox.confirm('确定要退出登录吗？', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        })
        userStore.logout()
        router.push('/login')
      } catch {
        // User cancelled
      }
      break
  }
}
</script>

<style scoped lang="scss">
@use '@/styles/variables.scss' as *;

.app-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 60px;
  padding: 0 24px;
  background: var(--bg-color);
  border-bottom: 1px solid rgba(0, 0, 0, 0.08);
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.05);
  backdrop-filter: blur(10px);
  z-index: 999;
  transition: all 0.3s ease;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 0 8px;
  flex: 1;
}

.collapse-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: var(--text-color-secondary);
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);

  &:hover {
    background: rgba(64, 158, 255, 0.1);
    color: var(--primary-color);
    transform: scale(1.05);
    box-shadow: 0 4px 12px rgba(64, 158, 255, 0.2);
  }
}

.header-right {
  display: flex;
  align-items: center;
  gap: 16px;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.action-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: var(--text-color-secondary);
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);

  &:hover {
    background: rgba(64, 158, 255, 0.1);
    color: var(--primary-color);
    transform: scale(1.05);
    box-shadow: 0 4px 12px rgba(64, 158, 255, 0.2);
  }
}

.notification-btn {
  position: relative;

  :deep(.el-badge__content) {
    height: 18px;
    line-height: 18px;
    padding: 0 6px;
    font-size: 12px;
    font-weight: 500;
    background: linear-gradient(135deg, var(--danger-color), var(--warning-color));
    box-shadow: 0 2px 8px rgba(var(--danger-color), 0.3);
  }
}

.header-divider {
  height: 24px;
  margin: 0 8px;
  border-color: rgba(0, 0, 0, 0.08);
}

.user-dropdown {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 12px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);

  &:hover {
    background: rgba(64, 158, 255, 0.1);
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(64, 158, 255, 0.2);
  }
}

.user-avatar {
  background: linear-gradient(135deg, var(--primary-color), var(--primary-dark));
  color: #fff;
  box-shadow: 0 2px 8px rgba(64, 158, 255, 0.3);
  transition: all 0.3s ease;

  .user-dropdown:hover & {
    transform: scale(1.1);
    box-shadow: 0 4px 16px rgba(64, 158, 255, 0.4);
  }
}

.user-info {
  display: flex;
  flex-direction: column;
  line-height: 1.3;
  min-width: 0;
}

.user-name {
  font-size: 14px;
  font-weight: 500;
  color: var(--text-color-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.user-role {
  font-size: 12px;
  color: var(--text-color-secondary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.dropdown-arrow {
  color: var(--text-color-secondary);
  transition: transform 0.3s ease;
  flex-shrink: 0;
}

.user-dropdown:hover .dropdown-arrow {
  transform: translateY(2px) rotate(180deg);
}

// Dropdown menu styles
:deep(.el-dropdown-menu) {
  border-radius: 8px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  border: 1px solid rgba(0, 0, 0, 0.08);
  overflow: hidden;
  background: var(--bg-color);
}

:deep(.el-dropdown-menu__item) {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  font-size: 14px;
  transition: all 0.3s ease;
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
  color: var(--text-color-primary);

  &:last-child {
    border-bottom: none;
  }

  .el-icon {
    font-size: 18px;
    color: var(--text-color-secondary);
    transition: all 0.3s ease;
  }

  &:hover {
    background: rgba(64, 158, 255, 0.1);
    color: var(--primary-color);

    .el-icon {
      color: var(--primary-color);
      transform: scale(1.1);
    }
  }
}

// Search dialog
.search-dialog {
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
  border: 1px solid rgba(0, 0, 0, 0.08);
  background: var(--bg-color);

  :deep(.el-dialog__header) {
    display: none;
  }

  :deep(.el-dialog__body) {
    padding: 16px;
  }

  :deep(.el-input) {
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

    .el-input__wrapper {
      border-radius: 8px;
      border: 1px solid rgba(64, 158, 255, 0.2);
      background: var(--bg-color);

      &:focus-within {
        border-color: var(--primary-color);
        box-shadow: 0 0 0 2px rgba(64, 158, 255, 0.2);
      }
    }
  }
}

// Responsive adjustments
@media (max-width: 768px) {
  .app-header {
    padding: 0 16px;
  }

  .user-info {
    display: none;
  }

  .header-left {
    gap: 12px;
  }

  .header-right {
    gap: 12px;
  }

  .collapse-btn,
  .action-btn {
    width: 36px;
    height: 36px;
  }
}
</style>
