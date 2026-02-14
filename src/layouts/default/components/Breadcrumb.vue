<template>
  <el-breadcrumb class="layout-breadcrumb" separator="/">
    <el-breadcrumb-item v-for="item in breadcrumbs" :key="item.path">
      <span v-if="item.redirect === 'noredirect' || item === breadcrumbs[breadcrumbs.length - 1]">
        {{ item.title }}
      </span>
      <router-link v-else :to="item.path">
        {{ item.title }}
      </router-link>
    </el-breadcrumb-item>
  </el-breadcrumb>
</template>

<script setup lang="ts">
import { watch, ref } from 'vue'
import { useRoute } from 'vue-router'

interface BreadcrumbItem {
  path: string
  title: string
  redirect?: string
}

const route = useRoute()
const breadcrumbs = ref<BreadcrumbItem[]>([])

function generateBreadcrumbs() {
  const matched = route.matched.filter((item) => item.meta && item.meta.title)
  const result: BreadcrumbItem[] = [
    {
      path: '/admin/dashboard',
      title: '首页'
    }
  ]

  matched.forEach((item) => {
    if (item.path !== '/admin/dashboard') {
      result.push({
        path: item.path,
        title: item.meta.title as string,
        redirect: item.redirect as string
      })
    }
  })

  breadcrumbs.value = result
}

watch(
  () => route.path,
  () => {
    generateBreadcrumbs()
  },
  { immediate: true }
)
</script>

<style scoped lang="scss">
@use '@/styles/variables.scss' as *;

.layout-breadcrumb {
  font-size: 14px;
  padding: 8px 16px;
  background-color: #f8f9fa;
  border-radius: 8px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;

  &:hover {
    box-shadow: 0 2px 8px rgba(39, 169, 226, 0.15);
    transform: translateY(-1px);
  }

  :deep(.el-breadcrumb__separator) {
    color: #adb5bd;
    margin: 0 8px;
    font-weight: 300;
  }

  :deep(.el-breadcrumb__inner) {
    a {
      color: #495057;
      font-weight: 500;
      text-decoration: none;
      transition: all 0.3s ease;

      &:hover {
        color: #27a9e2;
        text-decoration: underline;
        transform: translateX(2px);
      }
    }
  }

  :deep(.el-breadcrumb__item:last-child .el-breadcrumb__inner) {
    color: #27a9e2;
    font-weight: 600;
    font-size: 15px;
  }
}

// 响应式设计
@media (max-width: 768px) {
  .layout-breadcrumb {
    font-size: 12px;
    padding: 6px 12px;

    :deep(.el-breadcrumb__separator) {
      margin: 0 6px;
    }

    :deep(.el-breadcrumb__item:last-child .el-breadcrumb__inner) {
      font-size: 13px;
    }
  }
}
</style>
