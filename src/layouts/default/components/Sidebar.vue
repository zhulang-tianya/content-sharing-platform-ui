<template>
  <aside class="app-sidebar" :class="{ 'is-collapsed': collapsed }">
    <div class="sidebar-header">
      <div class="brand">
        <div class="brand-icon">
          <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="32" height="32" rx="8" fill="currentColor" />
            <path
              d="M10 16L14 20L22 12"
              stroke="white"
              stroke-width="2.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>
        <transition name="brand-text">
          <span v-if="!collapsed" class="brand-name">EnterpriseOS</span>
        </transition>
      </div>
    </div>

    <el-scrollbar class="sidebar-scroll">
      <nav class="sidebar-nav">
        <ul class="menu-list">
          <li v-for="item in menus" :key="item.path" class="menu-item">
            <template v-if="item.children && item.children.length">
              <div
                class="menu-title"
                :class="{ 'is-active': isMenuActive(item) }"
                @click="toggleSubmenu(item.path)"
              >
                <div class="menu-icon">
                  <el-icon :size="20"><component :is="item.icon" /></el-icon>
                </div>
                <transition name="fade">
                  <span v-if="!collapsed" class="menu-text">{{ item.name }}</span>
                </transition>
                <transition name="fade">
                  <el-icon
                    v-if="!collapsed"
                    class="menu-arrow"
                    :class="{ 'is-open': openMenus.includes(item.path) }"
                  >
                    <ArrowRight />
                  </el-icon>
                </transition>
              </div>
              <transition name="submenu">
                <ul v-if="!collapsed && openMenus.includes(item.path)" class="submenu-list">
                  <li
                    v-for="child in item.children"
                    :key="child.path"
                    class="submenu-item"
                    :class="{ 'is-active': activeMenu === child.path }"
                    @click="navigateTo(child.path)"
                  >
                    <div class="submenu-content">
                      <div class="submenu-icon">
                        <el-icon :size="16">
                          <component :is="getChildIcon(child)" />
                        </el-icon>
                      </div>
                      <span class="submenu-text">{{ child.name }}</span>
                    </div>
                  </li>
                </ul>
              </transition>
            </template>
            <template v-else>
              <div
                class="menu-title"
                :class="{ 'is-active': activeMenu === item.path }"
                @click="navigateTo(item.path)"
              >
                <div class="menu-icon">
                  <el-icon :size="20"><component :is="item.icon" /></el-icon>
                </div>
                <transition name="fade">
                  <span v-if="!collapsed" class="menu-text">{{ item.name }}</span>
                </transition>
                <div v-if="!collapsed" class="menu-arrow-placeholder" />
              </div>
            </template>
          </li>
        </ul>
      </nav>
    </el-scrollbar>

    <div class="sidebar-footer">
      <div v-if="collapsed" class="user-mini">
        <el-avatar :size="32" class="user-avatar">
          <el-icon><User /></el-icon>
        </el-avatar>
      </div>
      <div v-else class="footer-info">
        <div class="version">v1.0.0</div>
        <div class="copyright">EnterpriseOS</div>
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  ArrowRight,
  User,
  UserFilled,
  Menu,
  Menu as MenuIcon,
  DataAnalysis,
  DocumentCopy,
  Operation,
  Bell,
  House,
  Setting
} from '@element-plus/icons-vue'

export interface MenuItem {
  path: string
  name: string
  icon?: string
  children?: MenuItem[]
  meta?: Record<string, any>
}

interface SidebarProps {
  collapsed?: boolean
  menus?: MenuItem[]
}

const props = withDefaults(defineProps<SidebarProps>(), {
  collapsed: false,
  menus: () => []
})

const route = useRoute()
const router = useRouter()

const activeMenu = computed(() => route.path)
const openMenus = ref<string[]>([])

function isMenuActive(item: MenuItem): boolean {
  if (item.path === activeMenu.value) return true
  if (item.children) {
    return item.children.some(child => child.path === activeMenu.value)
  }
  return false
}

function toggleSubmenu(path: string) {
  const index = openMenus.value.indexOf(path)
  if (index > -1) {
    openMenus.value.splice(index, 1)
  } else {
    // 只允许同时展开一个子菜单，保持界面整洁
    openMenus.value = [path]
  }
}

function getChildIcon(child: MenuItem): any {
  const iconMap: Record<string, any> = {
    用户管理: UserFilled,
    角色管理: User,
    菜单管理: MenuIcon,
    字典管理: DocumentCopy,
    操作日志: Operation,
    内容管理: DataAnalysis,
    分类管理: Menu,
    统计分析: DataAnalysis,
    仪表盘: House,
    系统管理: Setting,
    通知中心: Bell
  }
  return iconMap[child.name] || Menu
}

function navigateTo(path: string) {
  router.push(path)
}

watch(
  () => route.path,
  path => {
    props.menus.forEach(item => {
      if (item.children) {
        const hasActiveChild = item.children.some(child => child.path === path)
        if (hasActiveChild && !openMenus.value.includes(item.path)) {
          openMenus.value.push(item.path)
        }
      }
    })
  },
  { immediate: true }
)
</script>

<style scoped lang="scss">
@use '@/styles/variables.scss' as *;

.app-sidebar {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  width: 260px;
  height: 100vh;
  background: linear-gradient(135deg, #2a2a2a 0%, #1a1a1a 100%);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  overflow: hidden;
  box-shadow: 4px 0 24px rgba(0, 0, 0, 0.25);
  border-right: 1px solid rgba(255, 255, 255, 0.08);
  font-family: $primary-font;

  &.is-collapsed {
    width: 80px;

    .sidebar-header {
      padding: 0;
      justify-content: center;
    }

    .menu-title {
      justify-content: center;
      padding: 12px;

      .menu-arrow {
        display: none;
      }

      .menu-arrow-placeholder {
        display: none;
      }
    }

    .footer-info {
      display: none;
    }
  }
}

.sidebar-header {
  display: flex;
  align-items: center;
  height: 64px;
  padding: 0 24px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(10px);
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
}

.brand-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, $primary-color, $primary-dark);
  border-radius: 10px;
  flex-shrink: 0;
  box-shadow: 0 4px 16px rgba(64, 158, 255, 0.3);
  transition: transform 0.3s ease;

  &:hover {
    transform: scale(1.05);
  }

  svg {
    width: 22px;
    height: 22px;
  }
}

.brand-name {
  font-size: 18px;
  font-weight: 700;
  color: #ffffff;
  white-space: nowrap;
  letter-spacing: -0.02em;
  flex: 1;
  background: linear-gradient(135deg, #ffffff, #b0c4de);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.sidebar-scroll {
  flex: 1;
  overflow: hidden;
}

.sidebar-nav {
  padding: 20px 0;
}

.menu-list {
  list-style: none;
  margin: 0;
  padding: 0 12px;
}

.menu-item {
  margin-bottom: 4px;
}

.menu-title {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 18px;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  color: #b0b0b0;
  position: relative;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.01);

  &:hover {
    background: rgba(64, 158, 255, 0.1);
    color: #ffffff;
    transform: translateX(8px);
    box-shadow: 0 6px 16px rgba(64, 158, 255, 0.2);
  }

  &.is-active {
    background: linear-gradient(135deg, rgba(64, 158, 255, 0.18), rgba(51, 126, 204, 0.18));
    color: #ffffff;
    transform: translateX(8px);
    box-shadow: 0 6px 20px rgba(64, 158, 255, 0.3);

    &::before {
      content: '';
      position: absolute;
      left: 0;
      top: 0;
      bottom: 0;
      width: 4px;
      background: linear-gradient(to bottom, $primary-color, $primary-dark);
      border-radius: 0 2px 2px 0;
    }

    &::after {
      content: '';
      position: absolute;
      right: 16px;
      top: 50%;
      transform: translateY(-50%);
      width: 4px;
      height: 4px;
      background: $primary-color;
      border-radius: 50%;
      box-shadow: 0 0 8px rgba(64, 158, 255, 0.6);
    }

    .menu-icon {
      color: $primary-color;
      transform: scale(1.15);
      box-shadow: 0 0 16px rgba(64, 158, 255, 0.5);
    }

    .menu-text {
      font-weight: 600;
    }
  }

  &:hover .menu-icon {
    color: $primary-color;
    transform: scale(1.1);
  }
}

.menu-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  background: rgba(255, 255, 255, 0.08);
  border-radius: 8px;
  color: #808080;
  flex-shrink: 0;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  border: 1px solid rgba(255, 255, 255, 0.05);
}

.menu-text {
  flex: 1;
  font-size: 15px;
  font-weight: 500;
  white-space: nowrap;
  letter-spacing: 0.02em;
  line-height: 1.4;
  font-family: $primary-font;
}

.menu-arrow {
  color: #808080;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  flex-shrink: 0;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  font-size: 16px;

  &.is-open {
    transform: rotate(90deg) scale(1.1);
    color: $primary-color;
  }
}

.menu-arrow-placeholder {
  width: 24px;
  height: 24px;
  flex-shrink: 0;
}

.submenu-list {
  list-style: none;
  margin: 8px 12px 12px;
  padding: 12px 0;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.03), rgba(255, 255, 255, 0.01));
  border-radius: 10px;
  border-left: 4px solid rgba(64, 158, 255, 0.4);
  box-shadow:
    inset 0 2px 8px rgba(0, 0, 0, 0.2),
    0 4px 16px rgba(0, 0, 0, 0.15);
  overflow: hidden;
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.04);
}

.submenu-item {
  margin: 0;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;

  &:hover {
    transform: translateX(8px);
  }

  &:not(:last-child) {
    border-bottom: 1px solid rgba(255, 255, 255, 0.04);
  }
}

.submenu-content {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 14px 24px;
  border-radius: 0 8px 8px 0;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  color: #a0a0a0;
  position: relative;
  margin-left: 12px;
  background: transparent;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, rgba(64, 158, 255, 0.1), transparent);
    transform: translateX(-100%);
    transition: transform 0.3s ease;
    z-index: 0;
  }

  &:hover {
    background: linear-gradient(135deg, rgba(64, 158, 255, 0.12), rgba(64, 158, 255, 0.05));
    color: #ffffff;
    box-shadow:
      0 3px 12px rgba(64, 158, 255, 0.2),
      inset 0 1px 0 rgba(255, 255, 255, 0.05);
    transform: translateX(4px);

    &::before {
      transform: translateX(0);
    }
  }

  .submenu-item.is-active & {
    background: linear-gradient(135deg, rgba(64, 158, 255, 0.18), rgba(51, 126, 204, 0.12));
    color: #ffffff;
    box-shadow:
      0 4px 16px rgba(64, 158, 255, 0.25),
      inset 0 1px 0 rgba(255, 255, 255, 0.1);
    transform: translateX(8px);

    &::before {
      content: '';
      position: absolute;
      left: 0;
      top: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(90deg, rgba(64, 158, 255, 0.2), transparent);
      transform: translateX(0);
    }

    &::after {
      content: '';
      position: absolute;
      left: -16px;
      top: 50%;
      transform: translateY(-50%);
      width: 6px;
      height: 6px;
      background: $primary-color;
      border-radius: 50%;
      box-shadow: 0 0 12px rgba(64, 158, 255, 0.8);
      z-index: 1;
    }

    .submenu-dot {
      background: linear-gradient(135deg, $primary-color, $primary-dark);
      box-shadow: 0 0 14px rgba(64, 158, 255, 0.8);
      transform: scale(1.3);
      border-color: rgba(255, 255, 255, 0.3);
    }
  }
}

.submenu-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.04));
  border-radius: 6px;
  flex-shrink: 0;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  z-index: 1;
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow:
    0 2px 6px rgba(0, 0, 0, 0.2),
    inset 0 1px 0 rgba(255, 255, 255, 0.05);
  color: #808080;

  &:hover {
    color: $primary-color;
    transform: scale(1.1);
    box-shadow:
      0 4px 12px rgba(64, 158, 255, 0.3),
      inset 0 1px 0 rgba(255, 255, 255, 0.1);
  }

  .submenu-item.is-active & {
    background: linear-gradient(135deg, rgba(64, 158, 255, 0.2), rgba(51, 126, 204, 0.15));
    color: $primary-color;
    transform: scale(1.15);
    box-shadow:
      0 4px 16px rgba(64, 158, 255, 0.4),
      inset 0 1px 0 rgba(255, 255, 255, 0.15);
    border-color: rgba(64, 158, 255, 0.3);
  }
}

.submenu-text {
  font-size: 14px;
  white-space: nowrap;
  flex: 1;
  position: relative;
  z-index: 1;
  font-weight: 400;
  letter-spacing: 0.02em;
  line-height: 1.5;
  font-family: $primary-font;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);

  .submenu-item.is-active & {
    font-weight: 600;
    text-shadow: 0 0 8px rgba(64, 158, 255, 0.4);
  }
}

.sidebar-footer {
  padding: 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(10px);
}

.user-mini {
  display: flex;
  justify-content: center;
}

.user-avatar {
  background: linear-gradient(135deg, $primary-color, $primary-dark);
  color: #fff;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(64, 158, 255, 0.3);

  &:hover {
    transform: scale(1.1);
    box-shadow: 0 6px 20px rgba(64, 158, 255, 0.4);
  }
}

.footer-info {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 8px 0;
}

.version {
  font-size: 12px;
  color: #808080;
  font-weight: 400;
  letter-spacing: 0.02em;
}

.copyright {
  font-size: 12px;
  color: #606060;
  font-weight: 500;
  letter-spacing: 0.02em;
  background: linear-gradient(135deg, #808080, #404040);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

// Transitions
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.brand-text-enter-active,
.brand-text-leave-active {
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.brand-text-enter-from,
.brand-text-leave-to {
  opacity: 0;
  transform: translateX(-10px);
}

.submenu-enter-active,
.submenu-leave-active {
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  overflow: hidden;
  max-height: 500px;
}

.submenu-enter-from {
  opacity: 0;
  max-height: 0;
  transform: translateX(-15px) scaleX(0.95);
}

.submenu-leave-to {
  opacity: 0;
  max-height: 0;
  transform: translateX(10px) scaleX(0.95);
}

.submenu-enter-to,
.submenu-leave-from {
  opacity: 1;
  max-height: 500px;
  transform: translateX(0) scaleX(1);
}

// Submenu item animations
.submenu-item {
  animation: submenuItemSlideIn 0.3s ease forwards;
  opacity: 0;
  transform: translateX(-10px);
}

.submenu-item:nth-child(1) {
  animation-delay: 0.1s;
}

.submenu-item:nth-child(2) {
  animation-delay: 0.15s;
}

.submenu-item:nth-child(3) {
  animation-delay: 0.2s;
}

.submenu-item:nth-child(4) {
  animation-delay: 0.25s;
}

.submenu-item:nth-child(5) {
  animation-delay: 0.3s;
}

@keyframes submenuItemSlideIn {
  from {
    opacity: 0;
    transform: translateX(-10px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

// Scrollbar styling
.sidebar-scroll {
  .el-scrollbar__wrap {
    margin-right: -8px;
    padding-right: 8px;
  }

  .el-scrollbar__thumb {
    background: rgba(255, 255, 255, 0.2);
    border-radius: 4px;

    &:hover {
      background: rgba(255, 255, 255, 0.3);
    }
  }
}

// Responsive adjustments
@media (max-width: 1024px) {
  .app-sidebar {
    width: 240px;

    &.is-collapsed {
      width: 76px;
    }
  }

  .menu-title {
    padding: 12px 16px;
    gap: 12px;
  }

  .menu-icon {
    width: 28px;
    height: 28px;
  }

  .menu-text {
    font-size: 14px;
  }

  .submenu-content {
    padding: 10px 18px;
    gap: 12px;
  }
}

@media (max-width: 768px) {
  .app-sidebar {
    width: 220px;

    &.is-collapsed {
      width: 70px;
    }
  }

  .sidebar-header {
    padding: 0 16px;
  }

  .brand-name {
    font-size: 16px;
  }

  .menu-list {
    padding: 0 8px;
  }

  .menu-title {
    padding: 10px 14px;
    gap: 10px;
    border-radius: 8px;
  }

  .menu-icon {
    width: 26px;
    height: 26px;
  }

  .menu-text {
    font-size: 13px;
  }

  .submenu-list {
    margin: 4px 8px 8px;
  }

  .submenu-content {
    padding: 8px 16px;
    gap: 10px;
  }

  .submenu-dot {
    width: 6px;
    height: 6px;
  }

  .submenu-text {
    font-size: 12px;
  }

  .sidebar-footer {
    padding: 16px;
  }
}

@media (max-width: 480px) {
  .app-sidebar {
    width: 200px;

    &.is-collapsed {
      width: 64px;
    }
  }

  .brand-name {
    font-size: 14px;
  }

  .menu-title {
    padding: 8px 12px;
  }

  .submenu-content {
    padding: 6px 12px;
  }

  .sidebar-footer {
    padding: 12px;
  }

  .version,
  .copyright {
    font-size: 10px;
  }
}
</style>
