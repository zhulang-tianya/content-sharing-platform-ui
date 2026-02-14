<template>
  <template v-if="!item.meta?.hidden">
    <el-sub-menu v-if="item.children && item.children.length > 0" :index="item.path">
      <template #title>
        <el-icon v-if="item.icon || item.meta?.icon">
          <component :is="item.icon || item.meta?.icon" />
        </el-icon>
        <span>{{ item.name || item.meta?.title }}</span>
      </template>
      <SidebarMenuItem
        v-for="child in item.children"
        :key="child.path"
        :item="child"
        :collapsed="collapsed"
      />
    </el-sub-menu>

    <el-menu-item v-else :index="item.path">
      <el-icon v-if="item.icon || item.meta?.icon">
        <component :is="item.icon || item.meta?.icon" />
      </el-icon>
      <template #title>
        <span>{{ item.name || item.meta?.title }}</span>
      </template>
    </el-menu-item>
  </template>
</template>

<script setup lang="ts">
import type { MenuItem } from './Sidebar.vue'

export interface SidebarMenuItemProps {
  item: MenuItem
  collapsed?: boolean
}

withDefaults(defineProps<SidebarMenuItemProps>(), {
  collapsed: false
})
</script>
