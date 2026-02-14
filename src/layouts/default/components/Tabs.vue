<template>
  <div class="layout-tabs">
    <el-scrollbar class="tabs-scrollbar">
      <div class="tabs-wrapper">
        <div
          v-for="tab in tabs"
          :key="tab.path"
          class="tab-item"
          :class="{ 'is-active': activeTab === tab.path }"
          @click="handleClick(tab)"
          @contextmenu.prevent="openContextMenu($event, tab)"
        >
          <span class="tab-title">{{ tab.label }}</span>
          <el-icon
            v-if="!tab.affix"
            class="tab-close"
            @click.stop="handleClose(tab)"
          >
            <Close />
          </el-icon>
        </div>
      </div>
    </el-scrollbar>

    <div class="tabs-actions">
      <el-dropdown @command="handleCommand">
        <el-button link class="action-btn">
          <el-icon><ArrowDown /></el-icon>
        </el-button>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item command="refresh">
              <el-icon><Refresh /></el-icon>
              刷新当前
            </el-dropdown-item>
            <el-dropdown-item command="closeOther">
              <el-icon><Close /></el-icon>
              关闭其他
            </el-dropdown-item>
            <el-dropdown-item command="closeLeft">
              <el-icon><DArrowLeft /></el-icon>
              关闭左侧
            </el-dropdown-item>
            <el-dropdown-item command="closeRight">
              <el-icon><DArrowRight /></el-icon>
              关闭右侧
            </el-dropdown-item>
            <el-dropdown-item command="closeAll" divided>
              <el-icon><CircleClose /></el-icon>
              关闭全部
            </el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>

    <teleport to="body">
      <div
        v-show="contextMenuVisible"
        class="context-menu"
        :style="contextMenuStyle"
      >
        <div class="context-menu-item" @click="handleContextCommand('refresh')">
          <el-icon><Refresh /></el-icon>
          刷新
        </div>
        <div class="context-menu-item" @click="handleContextCommand('close')">
          <el-icon><Close /></el-icon>
          关闭
        </div>
        <div class="context-menu-item" @click="handleContextCommand('closeOther')">
          <el-icon><Close /></el-icon>
          关闭其他
        </div>
      </div>
    </teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { Close, ArrowDown, Refresh, DArrowLeft, DArrowRight, CircleClose } from '@element-plus/icons-vue'
import { useSystemStore, type TabItem } from '@/stores/modules/system'

const router = useRouter()
const route = useRoute()
const systemStore = useSystemStore()

const tabs = computed(() => systemStore.getTabs)
const activeTab = computed(() => systemStore.getActiveTab)

const contextMenuVisible = ref(false)
const contextMenuStyle = ref<Record<string, string>>({})
const selectedTab = ref<TabItem | null>(null)

function handleClick(tab: TabItem) {
  router.push(tab.path)
  systemStore.setActiveTab(tab.path)
}

function handleClose(tab: TabItem) {
  systemStore.removeTab(tab.path)
  if (activeTab.value === tab.path && tabs.value.length > 0) {
    router.push(tabs.value[tabs.value.length - 1].path)
  }
}

function handleCommand(command: string) {
  switch (command) {
    case 'refresh':
      router.go(0)
      break
    case 'closeOther':
      systemStore.closeOtherTabs(activeTab.value)
      break
    case 'closeLeft':
      closeLeftTabs()
      break
    case 'closeRight':
      closeRightTabs()
      break
    case 'closeAll':
      systemStore.closeAllTabs()
      router.push('/admin/dashboard')
      break
  }
}

function closeLeftTabs() {
  const currentIndex = tabs.value.findIndex((t) => t.path === activeTab.value)
  if (currentIndex > 0) {
    const leftTabs = tabs.value.slice(0, currentIndex)
    leftTabs.forEach((tab) => {
      if (!tab.affix) {
        systemStore.removeTab(tab.path)
      }
    })
  }
}

function closeRightTabs() {
  const currentIndex = tabs.value.findIndex((t) => t.path === activeTab.value)
  if (currentIndex < tabs.value.length - 1) {
    const rightTabs = tabs.value.slice(currentIndex + 1)
    rightTabs.forEach((tab) => {
      if (!tab.affix) {
        systemStore.removeTab(tab.path)
      }
    })
  }
}

function openContextMenu(e: MouseEvent, tab: TabItem) {
  selectedTab.value = tab
  contextMenuVisible.value = true
  contextMenuStyle.value = {
    left: `${e.clientX}px`,
    top: `${e.clientY}px`
  }
}

function handleContextCommand(command: string) {
  if (!selectedTab.value) return

  switch (command) {
    case 'refresh':
      if (selectedTab.value.path === activeTab.value) {
        router.go(0)
      }
      break
    case 'close':
      handleClose(selectedTab.value)
      break
    case 'closeOther':
      systemStore.closeOtherTabs(selectedTab.value.path)
      router.push(selectedTab.value.path)
      break
  }

  contextMenuVisible.value = false
}

function closeContextMenu() {
  contextMenuVisible.value = false
}

onMounted(() => {
  document.addEventListener('click', closeContextMenu)
})

onUnmounted(() => {
  document.removeEventListener('click', closeContextMenu)
})

watch(
  () => route.path,
  (path) => {
    const tab: TabItem = {
      path,
      label: (route.meta?.title as string) || '未知页面',
      name: route.name as string,
      affix: route.meta?.affix as boolean
    }
    systemStore.addTab(tab)
  },
  { immediate: true }
)
</script>

<style scoped lang="scss">
@use '@/styles/variables.scss' as *;

.layout-tabs {
  display: flex;
  align-items: center;
  height: 44px;
  padding: 0 16px;
  background-color: #ffffff;
  border-bottom: 2px solid rgba(39, 169, 226, 0.1);
  box-shadow: none;

  .tabs-scrollbar {
    flex: 1;
    overflow: hidden;
  }

  .tabs-wrapper {
    display: flex;
    align-items: center;
    gap: 8px;
    white-space: nowrap;
  }

  .tab-item {
    display: inline-flex;
    align-items: center;
    height: 36px;
    padding: 0 16px;
    font-size: 14px;
    font-weight: 500;
    color: #495057;
    background-color: #f8f9fa;
    border-radius: 8px 8px 0 0;
    cursor: pointer;
    transition: all 0.3s ease;
    position: relative;
    border: 1px solid transparent;
    border-bottom: none;

    &:hover {
      color: #27a9e2;
      background-color: #e3f2fd;
      transform: translateY(-1px);
      box-shadow: 0 2px 8px rgba(39, 169, 226, 0.2);
    }

    &.is-active {
      color: #ffffff;
      background: linear-gradient(135deg, #27a9e2 0%, #1976d2 100%);
      box-shadow: 0 4px 12px rgba(39, 169, 226, 0.3);
      transform: translateY(-2px);
      border-color: #27a9e2;
    }

    .tab-title {
      max-width: 160px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .tab-close {
      margin-left: 8px;
      font-size: 14px;
      border-radius: 50%;
      padding: 2px;
      transition: all 0.2s ease;

      &:hover {
        background-color: rgba(255, 255, 255, 0.2);
        transform: scale(1.1);
      }
    }
  }

  .tabs-actions {
    margin-left: 16px;

    .action-btn {
      font-size: 16px;
      color: #6c757d;
      transition: all 0.3s ease;
      border-radius: 6px;
      padding: 4px 8px;

      &:hover {
        color: #27a9e2;
        background-color: #e3f2fd;
        transform: translateY(-1px);
      }
    }
  }
}

.context-menu {
  position: fixed;
  z-index: 9999;
  padding: 6px 0;
  background-color: #ffffff;
  border-radius: 8px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  border: 1px solid #e9ecef;
  backdrop-filter: blur(8px);

  .context-menu-item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 16px;
    font-size: 14px;
    color: #495057;
    cursor: pointer;
    transition: all 0.3s ease;
    border-radius: 4px;
    margin: 0 4px;

    &:hover {
      background-color: #e3f2fd;
      color: #27a9e2;
      transform: translateX(4px);
    }
  }
}

// 动画效果
.tab-item {
  animation: tabSlideIn 0.3s ease-out;
}

@keyframes tabSlideIn {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

// 响应式设计
@media (max-width: 768px) {
  .layout-tabs {
    height: 44px;
    padding: 0 12px;
  }

  .tab-item {
    height: 32px;
    padding: 0 12px;
    font-size: 13px;

    .tab-title {
      max-width: 120px;
    }
  }
}
</style>
